// A headless smoke test: a stub canvas that records every call, so the whole
// main module can be imported and each screen drawn in node without a browser.
// Run: node game/src/debug/smoke.js

function stubContext() {
  const calls = [];
  const handler = {
    get(target, prop) {
      if (prop === 'calls') return calls;
      if (prop === 'measureText') return (text) => ({ width: String(text).length * 6 });
      if (prop === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (prop === 'canvas') return { width: 1024, height: 640 };
      if (prop in target) return target[prop];
      return (...args) => {
        calls.push([prop, args]);
      };
    },
    set(target, prop, value) {
      target[prop] = value;
      return true;
    },
  };
  return new Proxy({}, handler);
}

const ctx = stubContext();
const canvas = {
  width: 0,
  height: 0,
  style: {},
  getContext: () => ctx,
  addEventListener() {},
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 1024, height: 640 }),
};

globalThis.window = {
  innerWidth: 1280,
  innerHeight: 800,
  devicePixelRatio: 1,
  location: { search: '?shot=cover' },
  addEventListener() {},
  localStorage: { getItem: () => null, setItem() {} },
  requestAnimationFrame: (fn) => setTimeout(() => fn(performance.now()), 0),
};
globalThis.document = {
  getElementById: (id) => (id === 'game' ? canvas : { textContent: '' }),
  addEventListener() {},
};
globalThis.URLSearchParams = URLSearchParams;
globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(performance.now()), 0);

const shot = process.argv[2] ?? 'cover';
globalThis.window.location.search = `?shot=${shot}`;
await import('../main.js');
await new Promise((resolve) => setTimeout(resolve, shot === 'atlas' ? 1200 : 80));
const ok = globalThis.window.__shotReady === true;
console.log(`shot ${shot}: ${ok ? 'painted' : 'NOT painted'}, ${ctx.calls.length} draw calls`);
if (!ok) process.exitCode = 1;
