// Boot and the one loop. The screen is a fixed 1024x640 logical canvas, scaled to
// fit the window; input is converted back to logical pixels. ?shot=cover|codex|
// atlas|second stages that screen instead of running the hunt, paints it twice
// and sets window.__shotReady for a screenshot.

import './boot.js';
import { SCREEN } from './ui/layout.js';
import { drawHunt } from './ui/hunt.js';
import { createRun, ROUNDS } from './game/run.js';
import { drawCodex } from './ui/codex.js';
import { drawAtlas } from './ui/atlas.js';
import { drawCover } from './ui/cover.js';
import { stageShot } from './debug/shots.js';
import { bindInput, logical } from './game/input.js';
import { advance, clamped } from './game/loop.js';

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

function paintScreen(screen, run, state = {}) {
  if (screen === 'hunt') drawHunt(ctx, run);
  else if (screen === 'codex') drawCodex(ctx, state);
  else if (screen === 'atlas') drawAtlas(ctx, state);
  else drawCover(ctx, state);
}

function runShot(name) {
  const run = createRun();
  const staged = stageShot(name, run);
  let painted = 0;
  function paint() {
    paintScreen(staged.screen, run, staged.state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const run = createRun();
  let current = 'cover';
  const screens = { get: () => current, set: (next) => { current = next; } };
  const announce = (text) => { status.textContent = text; };
  bindInput({ canvas, run, screens, announce });

  let leftover = 0;
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    leftover = advance(run, leftover + clamped((now - last) / 1000));
    last = now;
    paintScreen(current, run, { run });
  }

  announce('The Night Train. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
