import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

// Gedeelde bouwstenen voor alle visualisaties.

export const fmt = (v: number, d = 2) => {
  if (!Number.isFinite(v)) return v > 0 ? '∞' : v < 0 ? '−∞' : '—';
  const s = Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2) : v.toFixed(d).replace(/\.?0+$/, (m) => (m.includes('.') ? '' : m));
  return s.replace('-', '−');
};

export function useWidth<T extends HTMLElement>(fallback = 600): [RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [w, setW] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setW(el.clientWidth || fallback);
    const ro = new ResizeObserver(() => setW(el.clientWidth || fallback));
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, w];
}

export interface Scale { (v: number): number; inv: (p: number) => number; d: [number, number]; r: [number, number] }
export function scale(d: [number, number], r: [number, number]): Scale {
  const k = (r[1] - r[0]) / (d[1] - d[0]);
  const f = ((v: number) => r[0] + (v - d[0]) * k) as Scale;
  f.inv = (p: number) => d[0] + (p - r[0]) / k;
  f.d = d; f.r = r;
  return f;
}

export function niceStep(span: number, target = 8): number {
  const raw = span / target;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}

export function Axes({ sx, sy, labels = true, grid = true, xStep, yStep, piTicks = false }: { sx: Scale; sy: Scale; labels?: boolean; grid?: boolean; xStep?: number; yStep?: number; piTicks?: boolean }) {
  const [x0, x1] = sx.d, [y0, y1] = sy.d;
  const w = Math.abs(sx.r[1] - sx.r[0]);
  const xs = piTicks ? Math.PI / 2 : xStep ?? niceStep(x1 - x0, Math.max(4, Math.round(w / 70)));
  const ys = yStep ?? niceStep(y1 - y0, Math.max(4, Math.round(Math.abs(sy.r[0] - sy.r[1]) / 50)));
  const xt: number[] = [], yt: number[] = [];
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) xt.push(+v.toFixed(10));
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) yt.push(+v.toFixed(10));
  const ax = Math.min(Math.max(0, y0), y1), ay = Math.min(Math.max(0, x0), x1);
  const piLabel = (v: number) => {
    const k = Math.round(v / (Math.PI / 2));
    if (k === 0) return '0';
    const m: Record<number, string> = { 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π', [-1]: '−π/2', [-2]: '−π', [-3]: '−3π/2', [-4]: '−2π' };
    return m[k] ?? `${k / 2}π`;
  };
  return (
    <g>
      {grid && (
        <g className="grid">
          {xt.map((v) => <line key={'gx' + v} x1={sx(v)} x2={sx(v)} y1={sy.r[0]} y2={sy.r[1]} />)}
          {yt.map((v) => <line key={'gy' + v} y1={sy(v)} y2={sy(v)} x1={sx.r[0]} x2={sx.r[1]} />)}
        </g>
      )}
      <line className="ax" x1={sx.r[0]} x2={sx.r[1]} y1={sy(ax)} y2={sy(ax)} />
      <line className="ax" y1={sy.r[0]} y2={sy.r[1]} x1={sx(ay)} x2={sx(ay)} />
      {labels && xt.filter((v) => Math.abs(v) > 1e-9).map((v) => <text key={'lx' + v} x={sx(v)} y={sy(ax) + 15} textAnchor="middle">{piTicks ? piLabel(v) : fmt(v)}</text>)}
      {labels && yt.filter((v) => Math.abs(v) > 1e-9).map((v) => <text key={'ly' + v} x={sx(ay) - 6} y={sy(v) + 4} textAnchor="end">{fmt(v)}</text>)}
    </g>
  );
}

export function fnPath(f: (x: number) => number, sx: Scale, sy: Scale, n = 240, from?: number, to?: number): string {
  const a = from ?? sx.d[0], b = to ?? sx.d[1];
  const lim = Math.abs(sy.r[0] - sy.r[1]) * 4;
  let d = '';
  let pen = false;
  let prevY = NaN;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = f(x);
    const py = sy(y);
    if (!Number.isFinite(y) || Math.abs(py) > lim + Math.abs(sy.r[0]) || (pen && Math.abs(py - prevY) > lim / 2)) { pen = false; prevY = NaN; continue; }
    d += `${pen ? 'L' : 'M'}${sx(x).toFixed(1)} ${py.toFixed(1)}`;
    pen = true;
    prevY = py;
  }
  return d;
}

/** Sleepbare punten: geeft de pointerpositie in SVG-coördinaten door. */
export function useDrag(svg: RefObject<SVGSVGElement | null>, onMove: (x: number, y: number, id: string) => void) {
  const active = useRef<string | null>(null);
  const cb = useRef(onMove);
  cb.current = onMove;
  const pos = useCallback((e: PointerEvent | React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  }, [svg]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!active.current) return;
      e.preventDefault();
      const [x, y] = pos(e);
      cb.current(x, y, active.current);
    };
    const up = () => { active.current = null; };
    addEventListener('pointermove', move, { passive: false });
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, [pos]);
  return (id: string) => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.preventDefault();
      active.current = id;
      const [x, y] = pos(e);
      cb.current(x, y, id);
    },
  });
}

export function Slider({ id, label, value, min, max, step = 0.01, onChange, show }: { id: string; label: ReactNode; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; show?: string }) {
  return (
    <div className="ctl">
      <label htmlFor={id}><span>{label}</span><output htmlFor={id}>{show ?? fmt(value)}</output></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

export function Seg<T extends string | number>({ options, value, onChange }: { options: { v: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="group">
      {options.map((o) => <button key={String(o.v)} aria-pressed={o.v === value} onClick={() => onChange(o.v)}>{o.label}</button>)}
    </div>
  );
}

export function useInterval(fn: () => void, ms: number | null) {
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    if (ms === null) return;
    const id = setInterval(() => cb.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

export const reduceMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Haal een opgeloste kleur op voor canvas (light-dark() werkt alleen via een echte eigenschap). */
export function cssColor(el: Element, v: string): string {
  const probe = document.createElement('span');
  probe.style.color = `var(${v})`;
  probe.style.display = 'none';
  el.appendChild(probe);
  const c = getComputedStyle(probe).color;
  probe.remove();
  return c;
}

export function Frame({ children, caption }: { children: ReactNode; caption?: ReactNode }) {
  return (
    <figure className="widget" style={{ margin: '6px 0 18px' }}>
      {children}
      {caption && <figcaption className="wcap">{caption}</figcaption>}
    </figure>
  );
}
