import { isRunning, onMotionChange, setRunning } from './motion';
import { stream } from './stream';
import { lake } from './lake';
import { snow } from './snow';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;

/* Light and dark themes: dark unless the visitor has chosen light */
const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>('.theme');
const setTheme = (theme: string) => {
  root.dataset.theme = theme;
  themeButton?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
};
setTheme(root.dataset.theme || 'dark');
themeButton?.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('theme', root.dataset.theme!); } catch { /* not essential */ }
});
// The Back button can restore a page as it was before the theme changed.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  try { setTheme(localStorage.getItem('theme') || 'dark'); } catch { /* not essential */ }
});

/* Motion switch */
const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>('.motion'));
const paint = () => toggles.forEach((b) => { b.textContent = isRunning() ? 'Pause motion' : 'Play motion'; });
toggles.forEach((b) => b.addEventListener('click', () => setRunning(!isRunning())));
onMotionChange(paint);
paint();

const streamEl = $<HTMLCanvasElement>('stream');
if (streamEl) stream(streamEl, $('count'));
const snowEl = $<HTMLCanvasElement>('snow');
if (snowEl) snow(snowEl);
const lakeEl = $<HTMLCanvasElement>('lake');
if (lakeEl) lake(lakeEl);

/* 90 against 15 minutes: the cursor is the clock */
const race = $('race');
const range = $<HTMLInputElement>('race-range');
const says = $('race-says');
if (race && range && says) {
  const mins = (n: number) => `${n} minute${n === 1 ? '' : 's'}`;
  const set = (m: number) => {
    race.style.setProperty('--m', String(m / 90));
    race.style.setProperty('--new', String(Math.min(m, 15) / 90));
    let text = `After ${mins(m)}, the old job is ${Math.round((m / 90) * 100)}% done. `;
    if (m === 0) text = 'Both jobs start together.';
    else if (m < 15) text += `The new one is ${Math.round((m / 15) * 100)}% done.`;
    else if (m === 15) text += 'The new one has just finished.';
    else if (m < 90) text += `The new one finished ${mins(m - 15)} ago.`;
    else text = 'After 90 minutes, the old job finishes. The new one was done 75 minutes ago.';
    says.textContent = text;
    range.value = String(m);
    range.setAttribute('aria-valuetext', text);
  };
  range.addEventListener('input', () => set(Number(range.value)));
  const track = race.querySelector<HTMLElement>('.race-track');
  race.addEventListener('pointermove', (e) => {
    if (!track || e.pointerType !== 'mouse' || e.target === range) return;
    const r = track.getBoundingClientRect();
    set(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * 90));
  });
}

/* Console colours: sweep the cursor across the product */
const stage = $('stage');
if (stage) {
  const images = Array.from(stage.querySelectorAll('img'));
  const buttons = Array.from(stage.querySelectorAll<HTMLButtonElement>('.swatches button'));
  let current = 0;
  const load = (img: HTMLImageElement) => {
    if (!img.dataset.src) return;
    img.loading = 'eager';
    img.src = img.dataset.src;
    delete img.dataset.src;
  };
  const show = (i: number) => {
    if (i === current) return;
    current = i;
    const img = images[i];
    load(img);
    const swap = () => {
      if (current === i) images.forEach((el, k) => el.classList.toggle('on', k === i));
    };
    if (img.complete && img.naturalWidth) swap();
    else img.addEventListener('load', swap, { once: true });
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || (e.target as Element).closest('.swatches')) return;
    const r = stage.getBoundingClientRect();
    show(Math.min(images.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * images.length))));
  });
  // Fetch the other colours only once the section is close.
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    images.forEach(load);
    io.disconnect();
  }, { rootMargin: '300px' });
  io.observe(stage);
}
