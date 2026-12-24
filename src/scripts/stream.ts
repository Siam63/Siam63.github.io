import { fit, loop, onResize } from './motion';

/**
 * Hero: a queue of records. Left of the worker (the cursor) they crawl in a tight
 * bundle. At the worker they fan out into parallel lanes and speed up.
 */
const SLOW = 34;
const FAST = 250;
const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export function stream(canvas: HTMLCanvasElement, counter: HTMLElement | null) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const host = canvas.parentElement as HTMLElement;
  let w = 0, h = 0, n = 0, lanes = 0, tight = 0, wide = 0, midY = 0;
  let x = new Float32Array(0), lane = new Float32Array(0), len = new Float32Array(0);
  let rate = new Float32Array(0), heat = new Float32Array(0);
  const worker = { x: 0, y: 0 };
  let target: { x: number; y: number } | null = null;
  let boost = 0;
  let cleared = 0;
  let shown = 0;

  const spread = (px: number) => smooth(worker.x - 30, worker.x + Math.max(220, w * 0.34), px);

  function step(dt: number, t: number) {
    const to = target || { x: w * (0.44 + 0.1 * Math.sin(t * 0.3)), y: midY + h * 0.05 * Math.sin(t * 0.47) };
    const ease = 1 - Math.exp(-dt * (target ? 9 : 2));
    worker.x += (to.x - worker.x) * ease;
    worker.y += (to.y - worker.y) * ease;
    boost *= Math.exp(-dt * 1.6);
    const cool = Math.exp(-dt * 0.6);
    for (let i = 0; i < n; i++) {
      const before = x[i];
      x[i] += (SLOW + (FAST - SLOW) * spread(before)) * rate[i] * (1 + boost * 2) * dt;
      if (before < worker.x && x[i] >= worker.x) {
        heat[i] = 1;
        cleared++;
      } else heat[i] *= cool;
      if (x[i] > w + 30) {
        x[i] = -30 - Math.random() * 40;
        heat[i] = 0;
      }
    }
  }

  const colours = ['rgba(150,190,198,0.62)', '#b9a75c', '#dcab35', '#f2b01e'];
  function draw(t: number) {
    ctx.clearRect(0, 0, w, h);
    const buckets: number[][] = [[], [], [], []];
    for (let i = 0; i < n; i++) buckets[Math.min(3, Math.floor(heat[i] * 4))].push(i);
    const sigma = w * 0.2;
    ctx.lineCap = 'round';
    buckets.forEach((ids, b) => {
      ctx.strokeStyle = colours[b];
      ctx.lineWidth = b ? 3 : 2.4;
      ctx.beginPath();
      for (const i of ids) {
        const px = x[i];
        const s = spread(px);
        const pull = Math.exp(-((px - worker.x) ** 2) / (2 * sigma * sigma));
        const wave = Math.sin(px * 0.004 + t * 0.35 + lane[i] * 0.16) * (3 + 13 * s);
        const y = midY + (worker.y - midY) * pull + lane[i] * (tight + (wide - tight) * s) + wave;
        ctx.moveTo(px, y);
        ctx.lineTo(px + len[i] * (1 + s * 0.9), y);
      }
      ctx.stroke();
    });
  }

  function reset() {
    ({ w, h } = fit(canvas, ctx));
    const small = w < 700;
    midY = h * (small ? 0.775 : 0.73);
    lanes = small ? 15 : 23;
    tight = small ? 3.6 : 4.2;
    wide = (h * (small ? 0.15 : 0.36)) / lanes;
    n = Math.round(Math.min(1150, Math.max(300, w * 0.72)));
    x = new Float32Array(n); lane = new Float32Array(n); len = new Float32Array(n);
    rate = new Float32Array(n); heat = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      x[i] = Math.random() * w;
      lane[i] = Math.floor(Math.random() * lanes) - (lanes - 1) / 2;
      len[i] = 4 + Math.random() * 9;
      rate[i] = 0.75 + Math.random() * 0.5;
    }
    worker.x = w * 0.44;
    worker.y = midY;
    // Settle into a steady state so the queue is already formed on first paint.
    target = { ...worker };
    for (let k = 0; k < 420; k++) step(0.05, 0);
    target = null;
    cleared = shown;
    draw(0);
  }

  const place = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const reach = h * (w < 700 ? 0.03 : 0.16);
    target = {
      x: Math.min(w * 0.86, Math.max(w * 0.1, e.clientX - r.left)),
      y: Math.min(midY + reach, Math.max(midY - reach, e.clientY - r.top)),
    };
  };
  const release = () => { target = null; };
  host.addEventListener('pointermove', place, { passive: true });
  host.addEventListener('pointerdown', (e) => { place(e); boost = 1; }, { passive: true });
  host.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') release(); });
  host.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') window.setTimeout(release, 1600); });
  host.addEventListener('pointercancel', release);

  onResize(canvas, reset);
  loop(canvas, (dt, t) => {
    step(dt, t);
    draw(t);
    if (counter && cleared - shown > 24) {
      shown = cleared;
      counter.textContent = shown.toLocaleString('en-CA');
    }
  });
}
