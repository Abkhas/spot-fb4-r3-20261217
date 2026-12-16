// The named countdown: a clock with a name on its face, seconds it loses on a
// wrong tap or a UV reveal, and a stop when the hunt ends. Time is passed in by
// the loop, so a hidden tab pauses instead of draining the run.

export function createClock(name, seconds) {
  let limit = seconds;
  let left = seconds;
  let running = true;

  return {
    name,
    get limit() {
      return limit;
    },
    remaining() {
      return left;
    },
    running() {
      return running;
    },
    tick(dt) {
      if (!running) return;
      left = Math.max(0, left - dt);
      if (left === 0) running = false;
    },
    penalty(seconds) {
      left = Math.max(0, left - seconds);
      if (left === 0) running = false;
    },
    stop() {
      running = false;
    },
    reset(nextName = name, nextLimit = limit) {
      name = nextName;
      limit = nextLimit;
      left = nextLimit;
      running = true;
    },
    /** m:ss, the named timer's face. */
    text() {
      const whole = Math.ceil(left);
      const minutes = Math.floor(whole / 60);
      const seconds = whole % 60;
      return `${minutes}:${String(seconds).padStart(2, '0')}`;
    },
  };
}
