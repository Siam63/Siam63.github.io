import { fit, isRunning, loop, onMotionChange, onResize } from './motion';

/** Snow falls until this moment (midnight in Toronto). Move the date to bring it back another winter. */
const ENDS = Date.parse('2027-03-01T00:00:00-05:00');

type Flake = { x: number; y: number; r: number; depth: number; phase: number };

/**
 * A fixed layer between the page backgrounds and the content, so flakes never cross the text.
 * In the light theme it stays within the dark bands at the top and bottom of the page.
 */
export function snow(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context || Date.now() >= ENDS) return canvas.remove();
  const ctx = context;
  const bands = Array.from(document.querySelectorAll<HTMLElement>('.band'));
  let w = 0, h = 0, scroll = window.scrollY;
  let flakes: Flake[] = [];

  // One soft-edged flake, drawn once and reused.
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const pen = sprite.getContext('2d')!;
  const glow = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, 'rgba(236,245,247,1)');
  glow.addColorStop(0.4, 'rgba(236,245,247,0.75)');
  glow.addColorStop(1, 'rgba(236,245,247,0)');
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 32, 32);

  function reset() {
    ({ w, h } = fit(canvas, ctx));
    const n = Math.round(Math.min(45, Math.max(14, (w * h) / 32000)));
    flakes = Array.from({ length: n }, () => {
      const depth = 0.3 + 0.7 * Math.random() ** 1.6;
      return { x: Math.random() * w, y: Math.random() * h, r: 1.4 + depth * 2.8, depth, phase: Math.random() * 6.28 };
    });
  }

  function step(dt: number, t: number) {
    // Near flakes move further with the page than distant ones.
    const moved = window.scrollY - scroll;
    scroll = window.scrollY;
    const span = h + 20;
    for (const f of flakes) {
      f.y += (10 + 22 * f.depth) * dt - moved * f.depth * 0.6;
      f.x += (Math.sin(t * 0.6 + f.phase) * 11 + 5) * f.depth * dt;
      f.y = ((((f.y + 10) % span) + span) % span) - 10;
      if (f.x > w + 6) f.x = -6;
      else if (f.x < -6) f.x = w + 6;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = document.documentElement.dataset.theme === 'dark';
    const dim = dark ? 0.5 : 0; // Behind body text the snow is fainter; in the light theme there is none.
    const areas = bands.map((el) => el.getBoundingClientRect());
    for (const f of flakes) {
      const onBand = areas.some((r) => f.y > r.top && f.y < r.bottom);
      const alpha = (0.12 + f.depth * 0.33) * (onBand ? 1 : dim);
      if (!alpha) continue;
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    }
  }

  onResize(canvas, reset);
  loop(canvas, (dt, t) => { step(dt, t); draw(); });
  onMotionChange(() => { if (!isRunning()) ctx.clearRect(0, 0, w, h); });
}
