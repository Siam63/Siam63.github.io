import { fit, loop, onResize } from './motion';

/** Footer: a fishing line that hangs from the surface, and a small school that follows the lure. */
type Fish = { x: number; y: number; vx: number; vy: number; size: number; phase: number; ring: number };
const LINKS = 22;

export function lake(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const host = canvas.parentElement as HTMLElement;
  let w = 0, h = 0;
  let px: number[] = [], py: number[] = [], ox: number[] = [], oy: number[] = [];
  let school: Fish[] = [];
  let target: { x: number; y: number } | null = null;
  const lure = { x: 0, y: 0 };

  function reset() {
    ({ w, h } = fit(canvas, ctx));
    lure.x = w * 0.74;
    lure.y = h * 0.5;
    px = []; py = [];
    for (let i = 0; i <= LINKS; i++) {
      px.push(w * 0.7 + (lure.x - w * 0.7) * (i / LINKS));
      py.push((lure.y * i) / LINKS);
    }
    ox = px.slice(); oy = py.slice();
    school = Array.from({ length: w < 700 ? 5 : 9 }, (_, i) => ({
      x: w * (0.52 + 0.05 * i), y: h * (0.62 + 0.1 * Math.sin(i * 2.1)),
      vx: i % 2 ? 22 : -22, vy: 0, size: 13 + ((i * 7) % 11), phase: i * 2.4, ring: 70 + (i % 3) * 46,
    }));
    draw(0);
  }

  function step(dt: number, t: number) {
    const to = target || { x: w * 0.76 + Math.sin(t * 0.4) * 40, y: h * 0.5 + Math.sin(t * 0.7) * 16 };
    const ease = 1 - Math.exp(-dt * (target ? 7 : 1.6));
    lure.x += (to.x - lure.x) * ease;
    lure.y += (to.y - lure.y) * ease;
    const rodX = lure.x + (w * 0.7 - lure.x) * 0.45;
    const seg = (Math.hypot(lure.x - rodX, lure.y) * 1.012) / LINKS;
    for (let i = 1; i < LINKS; i++) {
      const vx = (px[i] - ox[i]) * 0.94, vy = (py[i] - oy[i]) * 0.94;
      ox[i] = px[i]; oy[i] = py[i];
      px[i] += vx; py[i] += vy + 60 * dt * dt;
    }
    for (let k = 0; k < 30; k++) {
      px[0] = rodX; py[0] = -4; px[LINKS] = lure.x; py[LINKS] = lure.y;
      for (let i = 0; i < LINKS; i++) {
        const dx = px[i + 1] - px[i], dy = py[i + 1] - py[i];
        const d = Math.hypot(dx, dy) || 1;
        const f = ((d - seg) / d) * 0.5;
        px[i] += dx * f; py[i] += dy * f; px[i + 1] -= dx * f; py[i + 1] -= dy * f;
      }
    }
    px[LINKS] = lure.x; py[LINKS] = lure.y;
    for (const f of school) {
      // Each fish keeps its own spot around the lure so the school never piles up.
      const a = f.phase + t * 0.25;
      const dx = lure.x + Math.cos(a) * f.ring * 1.5 - f.x;
      const dy = lure.y + 34 + Math.sin(a) * f.ring * 0.62 - f.y;
      const d = Math.hypot(dx, dy) || 1;
      const pull = Math.min(d, 220) * 0.9;
      f.vx += ((dx / d) * pull - f.vx * 0.8) * dt;
      f.vy += ((dy / d) * pull - f.vy * 1.2) * dt;
      f.x += f.vx * dt;
      f.y = Math.max(h * 0.08, Math.min(h - 20, f.y + f.vy * dt));
    }
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#2b6b79';
    for (const f of school) {
      const s = f.size;
      const wag = Math.sin(t * 7 + f.phase * 4) * s * 0.18;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.scale(f.vx >= 0 ? 1 : -1, 1);
      ctx.rotate(Math.max(-0.5, Math.min(0.5, Math.atan2(f.vy, Math.abs(f.vx) + 14))));
      ctx.beginPath();
      ctx.moveTo(s * 1.25, 0);
      ctx.quadraticCurveTo(s * 0.35, -s * 0.62, -s * 0.8, -s * 0.08);
      ctx.lineTo(-s * 1.4, -s * 0.42 + wag);
      ctx.lineTo(-s * 1.22, wag);
      ctx.lineTo(-s * 1.4, s * 0.42 + wag);
      ctx.lineTo(-s * 0.8, s * 0.08);
      ctx.quadraticCurveTo(s * 0.35, s * 0.62, s * 1.25, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(s * 0.35, -s * 0.28);
      ctx.lineTo(-s * 0.1, -s * 0.66);
      ctx.lineTo(-s * 0.42, -s * 0.16);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(214,230,232,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px[0], py[0]);
    for (let i = 1; i <= LINKS; i++) ctx.lineTo(px[i], py[i]);
    ctx.stroke();
    ctx.save();
    ctx.translate(lure.x, lure.y + 9);
    ctx.rotate(Math.sin(t * 2.2) * 0.12);
    ctx.fillStyle = '#f2b01e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d6e6e8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 11);
    ctx.lineTo(0, 17);
    ctx.arc(-4, 17, 4, 0, Math.PI * 0.95);
    ctx.stroke();
    ctx.restore();
  }

  const place = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    target = { x: e.clientX - r.left, y: Math.max(30, e.clientY - r.top) };
  };
  host.addEventListener('pointermove', place, { passive: true });
  host.addEventListener('pointerdown', place, { passive: true });
  host.addEventListener('pointerleave', () => { target = null; });
  onResize(canvas, reset);
  loop(canvas, (dt, t) => { step(dt, t); draw(t); });
}
