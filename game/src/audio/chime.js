// The find chime: two short notes, rising a step with every streak level, so a
// run's ear hears the multiplier before the eye reads it. Generated, no file.

let audio = null;

function context() {
  if (!audio) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audio = new AC();
  }
  return audio;
}

export function findChime(streak = 1) {
  const ac = context();
  if (!ac) return;
  const now = ac.currentTime;
  const base = 523.25 * Math.pow(2, Math.min(streak, 6) / 12);
  [0, 1].forEach((i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.frequency.value = base * (i ? 1.5 : 1);
    gain.gain.setValueAtTime(0.06, now + i * 0.09);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.2);
    osc.connect(gain).connect(ac.destination);
    osc.start(now + i * 0.09);
    osc.stop(now + i * 0.09 + 0.2);
  });
}
