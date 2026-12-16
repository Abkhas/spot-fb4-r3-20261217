// Screenshot driver: starts headless Chrome with a debugging port, navigates to
// a ?shot= scene, waits until the page sets window.__shotReady (two paints done),
// then captures the viewport as a PNG. Node's own WebSocket does the talking, so
// there is no dependency to install.
//
//   node game/src/debug/shoot.mjs <chrome-path> <url> <out.png>

import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chrome, url, out] = process.argv.slice(2);
if (!chrome || !url || !out) {
  console.error('usage: node shoot.mjs <chrome-path> <url> <out.png>');
  process.exit(1);
}

const port = 9340 + (process.pid % 100);
const profile = mkdtempSync(join(tmpdir(), 'shoot-'));
const child = spawn(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--window-size=1024,640',
  'about:blank',
], { stdio: 'ignore' });

async function waitForTarget() {
  for (let i = 0; i < 100; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('chrome did not start');
}

const target = await waitForTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
let nextId = 1;
const pending = new Map();

ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
};

function send(method, params = {}) {
  return new Promise((resolve) => {
    const id = nextId;
    nextId += 1;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await new Promise((resolve) => {
  ws.onopen = resolve;
});
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 640, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });

let ready = false;
for (let i = 0; i < 200 && !ready; i += 1) {
  await new Promise((r) => setTimeout(r, 100));
  const result = await send('Runtime.evaluate', { expression: 'window.__shotReady === true', returnByValue: true });
  ready = result.result?.result?.value === true;
}
const jpeg = /[.]jpe?g$/i.test(out);
const shot = await send('Page.captureScreenshot', jpeg ? { format: 'jpeg', quality: 82 } : { format: 'png' });
if (!ready || !shot.result?.data) {
  console.error(`capture failed: ready=${ready}`);
  child.kill();
  process.exit(1);
}
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
console.log(`wrote ${out} (ready=${ready})`);
ws.close();
child.kill();
