import { bluegill, largemouth, perch, type Species } from '../data/fish';
import { fit, loop, onResize } from './motion';

/**
 * Footer: a fishing line that hangs from the surface, and a mixed school that follows the lure.
 * Hold the lure still and one of them takes the hook, fights for a few seconds, then shakes free.
 */
type Fish = {
  kind: Kind; len: number; x: number; y: number; vx: number; vy: number;
  phase: number; ring: number; face: number; tilt: number;
};
type Kind = { name: string; colour: Species['colour']; eye: Species['eye']; body: Path2D; fins: Path2D; tail: Path2D; marks: Path2D };

const LINKS = 22;
const WAIT = 1.8; // seconds the lure must rest before a bite
const FIGHT = 6; // seconds on the hook
const REST = 2.5; // seconds before the next bite

const kind = (s: Species): Kind => ({
  name: s.name, colour: s.colour, eye: s.eye,
  body: new Path2D(s.body), fins: new Path2D(s.fins), tail: new Path2D(s.tail), marks: new Path2D(s.marks),
});

export function lake(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const host = canvas.parentElement as HTMLElement;
  const water = host.querySelector<HTMLElement>('.water');
  const [B, P, G] = [largemouth, perch, bluegill].map(kind);
  let w = 0, h = 0;
  let home = { x: 0, y: 0 };
  let floor = 0; // On phones the lure stays above the drawing and text.
  let px: number[] = [], py: number[] = [], ox: number[] = [], oy: number[] = [];
  let school: Fish[] = [];
  let target: { x: number; y: number } | null = null;
  let still = 0, rest = 0, fight = 0;
  let biter: Fish | null = null;
  let hooked = false;
  let letGo = 0;
  const lure = { x: 0, y: 0 };
  const hook = () => ({ x: lure.x - 5, y: lure.y + 27 });

  function reset() {
    ({ w, h } = fit(canvas, ctx));
    const small = w < 700;
    // Rest in the open water between the buttons and the text below them.
    const box = canvas.getBoundingClientRect();
    const gap = water?.getBoundingClientRect();
    home = { x: w * (small ? 0.6 : 0.74), y: gap ? gap.top - box.top + gap.height * (small ? 0.2 : 0.3) : h * 0.5 };
    floor = small && gap ? gap.bottom - box.top - 90 : h;
    lure.x = home.x; lure.y = home.y;
    px = []; py = [];
    for (let i = 0; i <= LINKS; i++) {
      px.push(w * 0.7 + (lure.x - w * 0.7) * (i / LINKS));
      py.push((lure.y * i) / LINKS);
    }
    ox = px.slice(); oy = py.slice();
    biter = null; hooked = false; still = 0;
    const mix = small ? [P, G, B, P, G] : [P, B, G, P, G, P, B, G, P];
    const scale = small ? 0.8 : 1;
    school = mix.map((k, i) => {
      const len = (k === B ? 102 : k === P ? 60 : 50) * (1 + (((i * 7) % 5) - 2) * 0.05) * scale;
      const dir = i % 2 ? 1 : -1;
      return {
        kind: k, len, x: w * (small ? 0.2 + 0.15 * i : 0.5 + 0.055 * i), y: home.y + 50 * scale + 44 * scale * Math.sin(i * 2.1),
        vx: dir * 22, vy: 0, phase: i * 2.4, ring: (78 + (i % 3) * 52) * scale, face: dir, tilt: 0,
      };
    });
    draw(0);
  }

  function free(dart: boolean) {
    if (hooked && biter && dart) {
      biter.vx = (biter.face >= 0 ? -1 : 1) * 260;
      biter.vy = 90;
    }
    biter = null; hooked = false; still = 0; rest = REST;
  }

  function step(dt: number, t: number) {
    if (letGo && performance.now() > letGo) leave();
    still = target ? still + dt : 0;
    rest = Math.max(0, rest - dt);
    if (!biter && still > WAIT && !rest) biter = school[Math.floor(Math.random() * school.length)];

    let to = target || { x: home.x + Math.sin(t * 0.4) * 40, y: home.y + Math.sin(t * 0.7) * 16 };
    if (hooked) {
      const pull = biter!.len / 60;
      to = { x: to.x + Math.sin(t * 2.7) * 16 * pull, y: to.y + (Math.sin(t * 5.3) * 7 + 8) * pull };
    }
    const ease = 1 - Math.exp(-dt * (target ? 7 : 1.6));
    lure.x += (to.x - lure.x) * ease;
    lure.y += (to.y - lure.y) * ease;
    const rodX = lure.x + (w * 0.7 - lure.x) * 0.45;
    const seg = (Math.hypot(lure.x - rodX, lure.y) * (hooked ? 1.001 : 1.012)) / LINKS;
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

    const at = hook();
    for (const f of school) {
      if (f === biter) {
        if (hooked) {
          // The mouth stays on the hook while the body swings and thrashes behind it.
          fight += dt;
          const side = Math.sin(t * 1.15 + f.phase) >= 0 ? 1 : -1;
          f.face += (side - f.face) * (1 - Math.exp(-dt * 7));
          f.tilt = -0.62 + Math.sin(t * 11) * 0.2 + Math.sin(t * 3.1) * 0.22;
          f.x = at.x - f.face * Math.cos(f.tilt) * f.len * 0.48;
          f.y = at.y - Math.sin(f.tilt) * f.len * 0.48;
          if (fight > FIGHT) free(true);
          continue;
        }
        const side = f.x <= at.x ? 1 : -1;
        const dx = at.x - side * f.len * 0.48 - f.x, dy = at.y - f.y;
        const d = Math.hypot(dx, dy) || 1;
        const speed = Math.min(340, 90 + d * 2.4);
        const turn = 1 - Math.exp(-dt * 6);
        f.vx += ((dx / d) * speed - f.vx) * turn;
        f.vy += ((dy / d) * speed - f.vy) * turn;
        f.x += f.vx * dt; f.y += f.vy * dt;
        f.face += (side - f.face) * turn;
        f.tilt += (Math.atan2(f.vy, Math.abs(f.vx) + 60) - f.tilt) * turn;
        if (d < 12) { hooked = true; fight = 0; }
        continue;
      }
      // Each fish keeps its own spot around the lure so the school never piles up.
      const a = f.phase + t * 0.25;
      const dx = lure.x + Math.cos(a) * f.ring * 1.5 - f.x;
      const dy = lure.y + 40 + Math.sin(a) * f.ring * 0.62 - f.y;
      const d = Math.hypot(dx, dy) || 1;
      const pull = Math.min(d, 220) * 0.9;
      f.vx += ((dx / d) * pull - f.vx * 0.8) * dt;
      f.vy += ((dy / d) * pull - f.vy * 1.2) * dt;
      f.x += f.vx * dt;
      f.y = Math.max(h * 0.06, Math.min(h - 24, f.y + f.vy * dt));
      if (Math.abs(f.vx) > 4) f.face += (Math.sign(f.vx) - f.face) * (1 - Math.exp(-dt * 5));
      const tilt = Math.max(-0.45, Math.min(0.45, Math.atan2(f.vy, Math.abs(f.vx) + 24)));
      f.tilt += (tilt - f.tilt) * (1 - Math.exp(-dt * 5));
    }
  }

  function drawFish(f: Fish, t: number) {
    const k = f.kind;
    const s = f.len / 100;
    const busy = f === biter;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.scale(Math.abs(f.face) < 0.12 ? (f.face < 0 ? -0.12 : 0.12) : f.face, 1);
    ctx.rotate(f.tilt);
    ctx.scale(s, s);
    // Seen from the side, a beating tail looks shorter and longer.
    ctx.save();
    ctx.translate(-31, 0);
    ctx.scale(0.8 + 0.2 * Math.sin(t * (busy ? 20 : 7) + f.phase * 4), 1);
    ctx.translate(31, 0);
    ctx.fillStyle = k.colour.fins;
    ctx.fill(k.tail);
    ctx.restore();
    ctx.fillStyle = k.colour.fins;
    ctx.fill(k.fins);
    ctx.fillStyle = k.colour.body;
    ctx.fill(k.body);
    ctx.fillStyle = k.colour.marks;
    ctx.fill(k.marks);
    ctx.fillStyle = '#071a21';
    ctx.beginPath();
    ctx.arc(k.eye[0], k.eye[1], k.eye[2], 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, w, h);
    for (const f of school) if (f !== biter) drawFish(f, t);
    ctx.strokeStyle = 'rgba(214,230,232,0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px[0], py[0]);
    for (let i = 1; i <= LINKS; i++) ctx.lineTo(px[i], py[i]);
    ctx.stroke();
    ctx.save();
    ctx.translate(lure.x, lure.y + 9);
    ctx.rotate(hooked ? 0 : Math.sin(t * 2.2) * 0.12);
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
    if (biter) drawFish(biter, t);
    if (biter && hooked) {
      ctx.globalAlpha = Math.min(1, fight * 4, (FIGHT - fight) * 3);
      ctx.fillStyle = '#fff';
      ctx.font = "600 16px 'Mona Sans Variable', system-ui, sans-serif";
      const right = lure.x > w - 170;
      ctx.textAlign = right ? 'right' : 'left';
      ctx.fillText(biter.kind.name, lure.x + (right ? -16 : 16), lure.y - 4);
      ctx.globalAlpha = 1;
    }
  }

  function leave() {
    letGo = 0;
    target = null;
    if (biter) free(true);
  }
  const place = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const next = { x: e.clientX - r.left, y: Math.min(floor, Math.max(30, e.clientY - r.top)) };
    // A resting hand still trembles, so tiny moves count as holding still.
    if (!target || Math.hypot(next.x - target.x, next.y - target.y) > 5) {
      still = 0;
      if (biter && !hooked) biter = null;
      target = next;
    }
    letGo = 0;
  };
  // A finger lifts after a tap, so leave the lure in the water long enough for a bite.
  const lift = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') leave();
    else if (target) letGo = performance.now() + (WAIT + FIGHT + 3) * 1000;
  };
  host.addEventListener('pointermove', place, { passive: true });
  host.addEventListener('pointerdown', place, { passive: true });
  host.addEventListener('pointerleave', lift);
  onResize(canvas, reset);
  loop(canvas, (dt, t) => { step(dt, t); draw(t); });
}
