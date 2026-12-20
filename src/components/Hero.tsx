import { useEffect, useRef, useState } from 'react';

// Live figuur op de startpagina: een discrete Fouriertransformatie van de
// omtrek van π, opnieuw opgebouwd uit draaiende cirkels (epicykels).

const OUTLINE: [number, number][] = [
  [8, 30], [14, 22], [24, 19], [92, 19], [92, 31], [72, 31], [71, 70], [74, 78], [80, 80], [86, 76], [90, 79],
  [84, 88], [74, 90], [64, 86], [61, 76], [61, 31], [41, 31], [39, 60], [34, 78], [26, 90], [18, 90], [17, 84],
  [25, 74], [29, 58], [30, 31], [22, 31], [15, 34], [8, 30],
];

function resample(pts: [number, number][], n: number): [number, number][] {
  const seg: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    seg.push(d);
    total += d;
  }
  const out: [number, number][] = [];
  let i = 0, acc = 0;
  for (let k = 0; k < n; k++) {
    const target = (k / n) * total;
    while (acc + seg[i] < target && i < seg.length - 1) { acc += seg[i]; i++; }
    const t = (target - acc) / seg[i];
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]);
  }
  return out;
}

interface Term { freq: number; amp: number; phase: number }

function dft(pts: [number, number][]): Term[] {
  const N = pts.length;
  const out: Term[] = [];
  for (let k = 0; k < N; k++) {
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) {
      const phi = (2 * Math.PI * k * n) / N;
      re += pts[n][0] * Math.cos(phi) + pts[n][1] * Math.sin(phi);
      im += pts[n][1] * Math.cos(phi) - pts[n][0] * Math.sin(phi);
    }
    re /= N; im /= N;
    const freq = k > N / 2 ? k - N : k;
    out.push({ freq, amp: Math.hypot(re, im), phase: Math.atan2(im, re) });
  }
  return out.sort((a, b) => b.amp - a.amp);
}

const N = 256;
const TERMS = dft(resample(OUTLINE, N).map(([x, y]) => [x - 50, y - 55] as [number, number]));

export function Hero({ terms = 48 }: { terms?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(terms);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, t = 0, w = 0, h = 0, dpr = 1;
    const trail: [number, number][] = [];
    const used = TERMS.slice(0, count);
    let colors = { ink: '#0e0e0e', red: '#e4002b', faint: '#ccc', blue: '#0b4f8a' };

    const readColors = () => {
      const cs = getComputedStyle(cv);
      const get = (v: string, fb: string) => cs.getPropertyValue(v).trim() || fb;
      // light-dark() wordt pas opgelost via een echte eigenschap
      const probe = document.createElement('span');
      cv.parentElement!.appendChild(probe);
      const res = (v: string) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
      colors = { ink: res('--ink') || get('--ink', colors.ink), red: res('--red'), faint: res('--ink-3'), blue: res('--blue') };
      probe.remove();
    };
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      readColors();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    size();
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onScheme = () => readColors();
    mq.addEventListener('change', onScheme);
    const mo = new MutationObserver(onScheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const frame = () => {
      const s = Math.min(w / 108, h / 92);
      const cx = w / 2, cy = h / 2 - 8;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      let x = 0, y = 0;
      ctx.lineWidth = 1;
      for (const term of used) {
        const px = x, py = y;
        const a = term.freq * t + term.phase;
        x += term.amp * Math.cos(a);
        y += term.amp * Math.sin(a);
        if (term.freq === 0) continue;
        ctx.strokeStyle = colors.faint;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(cx + px * s, cy + py * s, term.amp * s, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = colors.ink;
        ctx.beginPath();
        ctx.moveTo(cx + px * s, cy + py * s);
        ctx.lineTo(cx + x * s, cy + y * s);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      trail.push([x, y]);
      if (trail.length > N) trail.shift();
      ctx.strokeStyle = colors.red;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      trail.forEach(([tx, ty], i) => (i ? ctx.lineTo(cx + tx * s, cy + ty * s) : ctx.moveTo(cx + tx * s, cy + ty * s)));
      ctx.stroke();
      ctx.fillStyle = colors.red;
      ctx.beginPath();
      ctx.arc(cx + x * s, cy + y * s, 4.5, 0, Math.PI * 2);
      ctx.fill();
      t += (2 * Math.PI) / N;
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    // spoor vooraf vullen zodat π meteen zichtbaar is
    for (let i = 0; i < N; i++) {
      let x = 0, y = 0;
      for (const term of used) { const a = term.freq * t + term.phase; x += term.amp * Math.cos(a); y += term.amp * Math.sin(a); }
      trail.push([x, y]);
      t += (2 * Math.PI) / N;
    }
    if (reduce) {
      frame();
    } else {
      raf = requestAnimationFrame(frame);
    }
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      mq.removeEventListener('change', onScheme);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [count]);

  return (
    <div className="hero-art">
      <canvas ref={ref} aria-label="Draaiende cirkels die samen het symbool pi tekenen" role="img" />
      <div className="cap">
        <span>Fourierreeks: {count} draaiende cirkels tekenen π</span>
        <button className="linkbtn" style={{ padding: 0, fontSize: 13, flex: 'none' }} onClick={() => setCount((c) => (c >= 96 ? 6 : c * 2))}>
          {count >= 96 ? 'minder' : 'meer'}
        </button>
      </div>
    </div>
  );
}
