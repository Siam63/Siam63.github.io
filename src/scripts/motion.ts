/** One switch for all non-essential motion, seeded from the OS preference. */
type Listener = (running: boolean) => void;
const listeners: Listener[] = [];
const query = window.matchMedia('(prefers-reduced-motion: reduce)');
const KEY = 'motion';
/** A visitor's choice carries across pages for the rest of the visit. Storage can be blocked, so failures are ignored. */
const saved = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };
let running = saved() ? saved() === 'on' : !query.matches;

export const isRunning = () => running;
export const onMotionChange = (fn: Listener) => void listeners.push(fn);
export function setRunning(next: boolean) {
  if (next === running) return;
  running = next;
  try { sessionStorage.setItem(KEY, next ? 'on' : 'off'); } catch { /* not essential */ }
  listeners.forEach((fn) => fn(running));
}
query.addEventListener?.('change', (e) => { if (!saved()) setRunning(!e.matches); });

/** Runs `frame` only while the canvas is on screen, the tab is visible and motion is on. */
export function loop(canvas: HTMLCanvasElement, frame: (dt: number, t: number) => void) {
  let raf = 0;
  let last = 0;
  let visible = false;
  const tick = (now: number) => {
    const dt = Math.min(Math.max(0, now - last) / 1000, 0.05);
    last = now;
    frame(dt, now / 1000);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    const should = visible && running && !document.hidden;
    if (should && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    } else if (!should && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  onMotionChange(sync);
}

/** Sizes the backing store to the element and returns CSS pixel dimensions. */
export function fit(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

/** Calls `fn` on real size changes. Phones resize the viewport while scrolling, so small height shifts are ignored. */
export function onResize(canvas: HTMLCanvasElement, fn: () => void) {
  let w = 0;
  let h = 0;
  new ResizeObserver(() => {
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (!cw || !ch || (cw === w && Math.abs(ch - h) < 90)) return;
    w = cw;
    h = ch;
    fn();
  }).observe(canvas);
}
