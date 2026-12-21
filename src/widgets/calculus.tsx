import { useEffect, useMemo, useRef, useState } from 'react';
import { compile1 } from '../lib/expr';
import { Axes, cssColor, fmt, fnPath, reduceMotion, scale, Seg, Slider, useDrag, useInterval, useWidth, Frame } from './kit';

type Param = { name: string; min: number; max: number; step?: number; value: number; label?: string };

const H = (w: number, k = 0.62) => Math.round(Math.min(440, Math.max(230, w * k)));

/** Algemene plotter met parameters als schuifjes. */
export function Plot({ fns, params = [], x = [-5, 5], y = [-4, 4], piTicks, caption, legend }: { fns: string[]; params?: Param[]; x?: [number, number]; y?: [number, number]; piTicks?: boolean; caption?: string; legend?: string[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [vals, setVals] = useState<Record<string, number>>(() => Object.fromEntries(params.map((p) => [p.name, p.value])));
  const h = H(w);
  const sx = scale(x, [4, w - 4]), sy = scale(y, [h - 4, 4]);
  const compiled = useMemo(() => fns.map((f) => compile1(f, 'x', vals)), [fns, vals]);
  const cls = ['f1', 'f2', 'f3'];
  return (
    <Frame caption={caption}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Grafiek">
          <Axes sx={sx} sy={sy} piTicks={piTicks} />
          {compiled.map((f, i) => f && <path key={i} className={cls[i % 3]} d={fnPath(f, sx, sy, 400)} />)}
        </svg>
      </div>
      {legend && <div className="readout">{legend.map((l, i) => <span key={i} className={i === 0 ? 'r' : i === 1 ? 'bl' : ''}>— {l}</span>)}</div>}
      {params.length > 0 && (
        <div className="controls">
          {params.map((p) => <Slider key={p.name} id={'p-' + p.name} label={p.label ?? p.name} value={vals[p.name]} min={p.min} max={p.max} step={p.step ?? 0.01} onChange={(v) => setVals((s) => ({ ...s, [p.name]: v }))} />)}
        </div>
      )}
    </Frame>
  );
}

/** Koorde → raaklijn: de afgeleide als limiet van hellingen. */
export function Secant({ f = 'x^3/6 - x + 1', x = [-3.5, 3.5], y = [-2.5, 4], x0 = 1.2, h0 = 1.5, trace = false }: { f?: string; x?: [number, number]; y?: [number, number]; x0?: number; h0?: number; trace?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [a, setA] = useState(x0);
  const [hh, setH] = useState(h0);
  const [showTrace, setShowTrace] = useState(trace);
  const fx = useMemo(() => compile1(f)!, [f]);
  const ht = H(w);
  const sx = scale(x, [4, w - 4]), sy = scale(y, [ht - 4, 4]);
  const d = (t: number) => (fx(t + 1e-5) - fx(t - 1e-5)) / 2e-5;
  const slope = hh === 0 ? d(a) : (fx(a + hh) - fx(a)) / hh;
  const line = (m: number) => (t: number) => fx(a) + m * (t - a);
  const drag = useDrag(svg, (px) => setA(Math.max(x[0] + 0.2, Math.min(x[1] - 0.2, sx.inv(px)))));
  return (
    <Frame caption="Sleep het rode punt. Maak h klein en kijk wat de koorde doet.">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={ht} role="img" aria-label="Koorde en raaklijn">
          <Axes sx={sx} sy={sy} />
          {showTrace && <path className="f2" d={fnPath(d, sx, sy)} />}
          <path className="f3" style={{ strokeDasharray: 'none', strokeWidth: 2.4 }} d={fnPath(fx, sx, sy)} />
          <path className="f1" d={fnPath(line(slope), sx, sy)} />
          {hh !== 0 && <circle cx={sx(a + hh)} cy={sy(fx(a + hh))} r={6} className="handle b" />}
          <circle cx={sx(a)} cy={sy(fx(a))} r={8} className="handle r" />
          <circle cx={sx(a)} cy={sy(fx(a))} r={24} className="hit" {...drag('p')} />
          {showTrace && <circle cx={sx(a)} cy={sy(d(a))} r={5} fill="var(--blue)" />}
        </svg>
      </div>
      <div className="readout">
        <span>x = <b>{fmt(a)}</b></span>
        <span>h = <b>{fmt(hh, 3)}</b></span>
        <span className="r">helling = <b>{fmt(slope, 4)}</b></span>
        <span>f′(x) = <b>{fmt(d(a), 4)}</b></span>
      </div>
      <div className="controls">
        <Slider id="sec-h" label="h (afstand tot tweede punt)" value={hh} min={-2} max={2} step={0.01} onChange={(v) => setH(Math.abs(v) < 0.015 ? 0 : v)} />
      </div>
      <Seg options={[{ v: 0, label: 'Alleen f' }, { v: 1, label: 'Toon ook f′' }]} value={showTrace ? 1 : 0} onChange={(v) => setShowTrace(v === 1)} />
    </Frame>
  );
}

/** Riemann-sommen en de bepaalde integraal. */
export function Riemann({ f = 'sin(x) + 1.5', a = 0, b = 6, exact, x = [-0.5, 6.5], y = [-0.5, 3], n0 = 6 }: { f?: string; a?: number; b?: number; exact?: number; x?: [number, number]; y?: [number, number]; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [mode, setMode] = useState<'l' | 'r' | 'm' | 't'>('l');
  const fx = useMemo(() => compile1(f)!, [f]);
  const ht = H(w);
  const sx = scale(x, [4, w - 4]), sy = scale(y, [ht - 4, 4]);
  const dx = (b - a) / n;
  let sum = 0;
  const rects = Array.from({ length: n }, (_, i) => {
    const xl = a + i * dx, xr = xl + dx;
    if (mode === 't') {
      const yl = fx(xl), yr = fx(xr);
      sum += ((yl + yr) / 2) * dx;
      return <polygon key={i} points={`${sx(xl)},${sy(0)} ${sx(xl)},${sy(yl)} ${sx(xr)},${sy(yr)} ${sx(xr)},${sy(0)}`} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1} />;
    }
    const xs = mode === 'l' ? xl : mode === 'r' ? xr : (xl + xr) / 2;
    const yv = fx(xs);
    sum += yv * dx;
    const top = Math.min(sy(yv), sy(0)), hgt = Math.abs(sy(yv) - sy(0));
    return <rect key={i} x={sx(xl)} y={top} width={Math.max(0.5, sx(xr) - sx(xl))} height={hgt} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1} />;
  });
  const ex = exact ?? (() => { let s = 0; const N = 4000, h = (b - a) / N; for (let i = 0; i < N; i++) s += fx(a + (i + 0.5) * h) * h; return s; })();
  return (
    <Frame caption="Meer en smallere strookjes: de som nadert de oppervlakte.">
      <div ref={ref}>
        <svg className="fig" width={w} height={ht} role="img" aria-label="Riemann-som">
          <Axes sx={sx} sy={sy} />
          {rects}
          <path className="f3" style={{ strokeDasharray: 'none', strokeWidth: 2.4 }} d={fnPath(fx, sx, sy)} />
        </svg>
      </div>
      <div className="readout">
        <span className="r">som = <b>{fmt(sum, 4)}</b></span>
        <span>integraal = <b>{fmt(ex, 4)}</b></span>
        <span>fout = <b>{fmt(sum - ex, 4)}</b></span>
      </div>
      <div className="controls"><Slider id="rie-n" label="aantal strookjes n" value={n} min={1} max={100} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={[{ v: 'l', label: 'Links' }, { v: 'r', label: 'Rechts' }, { v: 'm', label: 'Midden' }, { v: 't', label: 'Trapezium' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

const TAYLOR: Record<string, { f: (x: number) => number; c: (k: number) => number; label: string; x: [number, number]; y: [number, number] }> = {
  sin: { f: Math.sin, c: (k) => (k % 2 === 0 ? 0 : ((k - 1) / 2) % 2 === 0 ? 1 / fact(k) : -1 / fact(k)), label: 'sin x', x: [-8, 8], y: [-2.5, 2.5] },
  cos: { f: Math.cos, c: (k) => (k % 2 === 1 ? 0 : (k / 2) % 2 === 0 ? 1 / fact(k) : -1 / fact(k)), label: 'cos x', x: [-8, 8], y: [-2.5, 2.5] },
  exp: { f: Math.exp, c: (k) => 1 / fact(k), label: 'eˣ', x: [-4, 3], y: [-1, 12] },
  ln: { f: (x) => Math.log(1 + x), c: (k) => (k === 0 ? 0 : (k % 2 ? 1 : -1) / k), label: 'ln(1+x)', x: [-1.5, 2.5], y: [-3, 2] },
  geo: { f: (x) => 1 / (1 - x), c: () => 1, label: '1/(1−x)', x: [-2, 1.6], y: [-2, 8] },
};
function fact(k: number) { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; }

export function Taylor({ fn = 'sin', n0 = 1 }: { fn?: keyof typeof TAYLOR; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [which, setWhich] = useState<string>(fn);
  const [n, setN] = useState(n0);
  const T = TAYLOR[which];
  const ht = H(w);
  const sx = scale(T.x, [4, w - 4]), sy = scale(T.y, [ht - 4, 4]);
  const p = (x: number) => { let s = 0, xp = 1; for (let k = 0; k <= n; k++) { s += T.c(k) * xp; xp *= x; } return s; };
  const terms = Array.from({ length: n + 1 }, (_, k) => T.c(k)).map((c, k) => (c === 0 ? '' : `${c > 0 ? '+' : '−'} ${fmt(Math.abs(c), 4)}x^${k}`)).filter(Boolean).slice(0, 6).join(' ');
  return (
    <Frame caption={`Taylorpolynoom van graad ${n} rond 0. Grijs: ${T.label}; rood: de benadering.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={ht} role="img" aria-label="Taylorbenadering">
          <Axes sx={sx} sy={sy} />
          <path className="f3" style={{ strokeDasharray: 'none', strokeWidth: 3, stroke: 'var(--ink-3)' }} d={fnPath(T.f, sx, sy, 400)} />
          <path className="f1" d={fnPath(p, sx, sy, 400)} />
        </svg>
      </div>
      <div className="readout"><span>P(x) = <b style={{ fontSize: 13 }}>{terms || '0'}{n > 5 ? ' …' : ''}</b></span></div>
      <div className="controls"><Slider id="tay-n" label="graad n" value={n} min={0} max={24} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={Object.entries(TAYLOR).map(([k, v]) => ({ v: k, label: v.label }))} value={which} onChange={(v) => { setWhich(v); }} />
    </Frame>
  );
}

/** Methode van Newton: raaklijn → nulpunt → herhalen. */
export function Newton({ f = 'x^3 - 2x - 5', x0 = 3.5, x = [-1, 4.5], y = [-12, 40] }: { f?: string; x0?: number; x?: [number, number]; y?: [number, number] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [start, setStart] = useState(x0);
  const [k, setK] = useState(0);
  const fx = useMemo(() => compile1(f)!, [f]);
  const d = (t: number) => (fx(t + 1e-6) - fx(t - 1e-6)) / 2e-6;
  const ht = H(w);
  const sx = scale(x, [4, w - 4]), sy = scale(y, [ht - 4, 4]);
  const xs = [start];
  for (let i = 0; i < k; i++) { const c = xs[xs.length - 1]; xs.push(c - fx(c) / d(c)); }
  const drag = useDrag(svg, (px) => { setStart(Math.max(x[0], Math.min(x[1], sx.inv(px)))); setK(0); });
  return (
    <Frame caption="Sleep het startpunt op de x-as en zet stappen.">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={ht} role="img" aria-label="Methode van Newton">
          <Axes sx={sx} sy={sy} />
          <path className="f3" style={{ strokeDasharray: 'none', strokeWidth: 2.4 }} d={fnPath(fx, sx, sy)} />
          {xs.slice(0, -1).map((c, i) => (
            <g key={i} opacity={i === xs.length - 2 ? 1 : 0.45}>
              <line x1={sx(c)} y1={sy(0)} x2={sx(c)} y2={sy(fx(c))} stroke="var(--ink-3)" strokeDasharray="3 3" />
              <line x1={sx(c)} y1={sy(fx(c))} x2={sx(xs[i + 1])} y2={sy(0)} stroke="var(--red)" strokeWidth={2} />
              <circle cx={sx(c)} cy={sy(fx(c))} r={4} fill="var(--red)" />
            </g>
          ))}
          {xs.map((c, i) => <circle key={'x' + i} cx={sx(c)} cy={sy(0)} r={i === xs.length - 1 ? 6 : 3.5} fill={i === xs.length - 1 ? 'var(--blue)' : 'var(--ink-2)'} />)}
          <circle cx={sx(start)} cy={sy(0)} r={22} className="hit" {...drag('s')} />
        </svg>
      </div>
      <div className="readout">
        {xs.map((c, i) => <span key={i}>x<sub>{i}</sub> = <b>{c.toFixed(i > 2 ? 10 : 6)}</b></span>).slice(-4)}
      </div>
      <div className="seg">
        <button onClick={() => setK((v) => Math.min(v + 1, 8))}>Volgende stap</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}

/** Eenheidscirkel met sinus- en cosinusgolf. */
export function UnitCircle({ angle = 0.8, wave = true }: { angle?: number; wave?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [t, setT] = useState(angle);
  const ht = Math.round(Math.min(360, Math.max(220, w * (wave ? 0.45 : 0.8))));
  const R = (ht - 40) / 2;
  const cx = R + 20, cy = ht / 2;
  const gx0 = cx + R + 30, gx1 = w - 10;
  const gs = scale([0, 2 * Math.PI], [gx0, gx1]);
  const px = cx + R * Math.cos(t), py = cy - R * Math.sin(t);
  const drag = useDrag(svg, (mx, my) => { let a = Math.atan2(cy - my, mx - cx); if (a < 0) a += 2 * Math.PI; setT(a); });
  const wavePath = (fn: (x: number) => number, upto: number) => { let d = ''; for (let i = 0; i <= 120; i++) { const a = (upto * i) / 120; d += `${i ? 'L' : 'M'}${gs(a)} ${cy - R * fn(a)}`; } return d; };
  return (
    <Frame caption="Sleep het punt rond de cirkel. Rood is de hoogte (sinus), blauw de breedte (cosinus).">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={ht} role="img" aria-label="Eenheidscirkel">
          <line className="ax" x1={cx - R - 10} x2={cx + R + 10} y1={cy} y2={cy} />
          <line className="ax" x1={cx} x2={cx} y1={cy - R - 10} y2={cy + R + 10} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--ink)" strokeWidth={1.5} />
          <path d={`M${cx + 22} ${cy}A22 22 0 ${t > Math.PI ? 1 : 0} 0 ${cx + 22 * Math.cos(t)} ${cy - 22 * Math.sin(t)}`} fill="none" stroke="var(--ink-2)" strokeWidth={1.5} />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--ink)" strokeWidth={2} />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="var(--red)" strokeWidth={3.2} />
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke="var(--blue)" strokeWidth={3.2} />
          {wave && w > 420 && (
            <g>
              <line className="ax" x1={gx0} x2={gx1} y1={cy} y2={cy} />
              <path d={wavePath(Math.sin, 2 * Math.PI)} stroke="var(--line)" strokeWidth={2} fill="none" />
              <path d={wavePath(Math.sin, t)} className="f1" />
              <path d={wavePath(Math.cos, t)} className="f2" />
              <line x1={px} y1={py} x2={gs(t)} y2={py} stroke="var(--red)" strokeDasharray="3 4" strokeWidth={1} />
              <circle cx={gs(t)} cy={py} r={4.5} fill="var(--red)" />
              <text x={gs(Math.PI)} y={cy + 16} textAnchor="middle">π</text>
              <text x={gs(2 * Math.PI) - 6} y={cy + 16} textAnchor="middle">2π</text>
            </g>
          )}
          <circle cx={px} cy={py} r={8} className="handle" />
          <circle cx={px} cy={py} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout">
        <span>θ = <b>{fmt(t, 3)}</b> rad = <b>{fmt((t * 180) / Math.PI, 1)}°</b></span>
        <span className="bl">cos θ = <b>{fmt(Math.cos(t), 3)}</b></span>
        <span className="r">sin θ = <b>{fmt(Math.sin(t), 3)}</b></span>
      </div>
    </Frame>
  );
}

/** Fourierreeksen: golven opbouwen uit sinussen. */
export function Fourier({ wave = 'square', n0 = 3 }: { wave?: 'square' | 'saw' | 'triangle'; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [kind, setKind] = useState(wave);
  const [n, setN] = useState(n0);
  const ht = H(w, 0.5);
  const sx = scale([-Math.PI, 3 * Math.PI], [4, w - 4]), sy = scale([-1.6, 1.6], [ht - 4, 4]);
  const target = (x: number) => {
    const u = ((((x + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
    if (kind === 'square') return u >= 0 ? 1 : -1;
    if (kind === 'saw') return u / Math.PI;
    return 1 - (2 * Math.abs(u)) / Math.PI;
  };
  const coef = (k: number) => {
    if (kind === 'square') return k % 2 ? 4 / (Math.PI * k) : 0;
    if (kind === 'saw') return (2 / (Math.PI * k)) * (k % 2 ? 1 : -1);
    return k % 2 ? 8 / (Math.PI * Math.PI * k * k) : 0;
  };
  const part = (x: number) => { let s = 0; for (let k = 1; k <= n; k++) { const c = coef(k); s += kind === 'triangle' ? c * Math.cos(k * x) : c * Math.sin(k * x); } return s; };
  return (
    <Frame caption={`Som van de eerste ${n} harmonischen.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={ht} role="img" aria-label="Fourierreeks">
          <Axes sx={sx} sy={sy} piTicks labels={w > 380} />
          <path d={fnPath(target, sx, sy, 800)} stroke="var(--ink-3)" strokeWidth={2} fill="none" />
          <path className="f1" d={fnPath(part, sx, sy, 800)} />
        </svg>
      </div>
      <div className="controls"><Slider id="fou-n" label="aantal termen" value={n} min={1} max={60} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={[{ v: 'square', label: 'Blokgolf' }, { v: 'saw', label: 'Zaagtand' }, { v: 'triangle', label: 'Driehoek' }]} value={kind} onChange={setKind} />
    </Frame>
  );
}

// ---------- convergentietoetsen ----------

const SERIES: Record<string, { label: string; a: (n: number) => number; f?: (x: number) => number; sum?: number; note: string }> = {
  harm: { label: '1/n', a: (n) => 1 / n, f: (x) => 1 / x, note: 'divergeert: de deelsommen groeien als ln N' },
  kwad: { label: '1/n²', a: (n) => 1 / (n * n), f: (x) => 1 / (x * x), sum: (Math.PI * Math.PI) / 6, note: 'convergeert naar π²/6' },
  wortel: { label: '1/√n', a: (n) => 1 / Math.sqrt(n), f: (x) => 1 / Math.sqrt(x), note: 'divergeert: nog groter dan 1/n' },
  half: { label: 'n/2ⁿ', a: (n) => n / 2 ** n, sum: 2, note: 'convergeert naar 2' },
  fac: { label: '1/n!', a: (n) => { let r = 1; for (let i = 2; i <= n; i++) r /= i; return r; }, sum: Math.E - 1, note: 'convergeert naar e − 1' },
};

/** Termen als staafjes van breedte 1, met de kromme f(x) erbij: de integraaltoets in beeld. */
export function SeriesTest({ s0 = 'kwad' }: { s0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState(s0);
  const [N, setN] = useState(10);
  const S = SERIES[key] ?? SERIES.kwad;
  const h = 220;
  const shown = Math.min(N, 12);
  const sx = scale([0.6, shown + 1.4], [30, w - 8]), sy = scale([0, Math.max(1, S.a(1)) * 1.08], [h - 22, 8]);
  let sum = 0;
  for (let n = 1; n <= N; n++) sum += S.a(n);
  const ratio = S.a(N) > 0 ? S.a(N + 1) / S.a(N) : 0;
  return (
    <Frame caption={`De staafjes hebben hoogte aₙ en breedte 1, dus hun oppervlakte is de som.${S.f ? ' De kromme f(x) loopt erdoorheen: hun oppervlaktes groeien samen, of blijven samen eindig.' : ''}`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Termen van de reeks ${S.label}`}>
          <line className="ax" x1={30} x2={w - 8} y1={sy(0)} y2={sy(0)} />
          <line className="ax" x1={30} x2={30} y1={8} y2={sy(0)} />
          <text x={26} y={sy(1) + 4} textAnchor="end" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>1</text>
          {Array.from({ length: shown }, (_, i) => i + 1).map((n) => (
            <g key={n}>
              <rect x={sx(n)} y={sy(S.a(n))} width={sx(n + 1) - sx(n) - 1} height={sy(0) - sy(S.a(n))} fill="var(--blue-fill)" stroke="var(--blue)" />
              <text x={sx(n + 0.5)} y={h - 6} textAnchor="middle" style={{ fontSize: 10, fill: 'var(--ink-3)' }}>{n}</text>
            </g>
          ))}
          {S.f && <path className="f1" d={fnPath(S.f, scale([1, shown + 1.4], [sx(1), sx(shown + 1.4)]), sy, 200)} />}
        </svg>
      </div>
      <div className="readout">
        <span>deelsom S<sub>{N}</sub> = <b>{fmt(sum, 5)}</b>{S.sum !== undefined && <> (som: {fmt(S.sum, 5)})</>}</span>
        <span>quotiënt a<sub>{N + 1}</sub>/a<sub>{N}</sub> = <b>{fmt(ratio, 4)}</b></span>
        <span>{S.note}</span>
      </div>
      <div className="controls"><Slider id="st-n" label="aantal termen N" value={N} min={1} max={200} step={1} onChange={setN} show={String(N)} /></div>
      <Seg options={Object.entries(SERIES).map(([v, s]) => ({ v, label: s.label }))} value={key} onChange={setKey} />
    </Frame>
  );
}

// ---------- machtreeksen in het complexe vlak ----------

type Cx = [number, number];
const PS: Record<string, { label: string; c: (k: number) => number; f: (z: Cx) => Cx; poles: Cx[]; R: number }> = {
  geo: { label: '1/(1−z)', c: () => 1, f: ([x, y]) => { const a = 1 - x, d = a * a + y * y; return [a / d, y / d]; }, poles: [[1, 0]], R: 1 },
  boog: { label: '1/(1+z²)', c: (k) => (k % 2 ? 0 : (k / 2) % 2 ? -1 : 1), f: ([x, y]) => { const a = 1 + x * x - y * y, b = 2 * x * y, d = a * a + b * b; return [a / d, -b / d]; }, poles: [[0, 1], [0, -1]], R: 1 },
  ln: { label: 'ln(1+z)', c: (k) => (k === 0 ? 0 : (k % 2 ? 1 : -1) / k), f: ([x, y]) => [Math.log(Math.hypot(1 + x, y)), Math.atan2(y, 1 + x)], poles: [[-1, 0]], R: 1 },
  exp: { label: 'eᶻ', c: (k) => { let r = 1; for (let i = 2; i <= k; i++) r /= i; return r; }, f: ([x, y]) => [Math.exp(x) * Math.cos(y), Math.exp(x) * Math.sin(y)], poles: [], R: Infinity },
};

/** Waar klopt de afgebroken machtreeks? Blauw: bijna exact, rood: ver ernaast. */
export function PowerDisc({ f0 = 'boog' }: { f0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const cv = useRef<HTMLCanvasElement>(null);
  const [key, setKey] = useState(f0);
  const [N, setN] = useState(10);
  const F = PS[key] ?? PS.boog;
  const h = Math.round(Math.min(320, w * 0.75));
  const span = 2.2, k = (2 * span) / w, y0 = (h / 2) * k;
  useEffect(() => {
    const el = cv.current!;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const W = Math.round(w * dpr), Hh = Math.round(h * dpr);
    el.width = W; el.height = Hh;
    const ctx = el.getContext('2d')!;
    const img = ctx.createImageData(W, Hh);
    const parse = (s: string) => (s.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
    const blue = parse(cssColor(el, '--blue')), red = parse(cssColor(el, '--red')), paper = parse(cssColor(el, '--paper-2'));
    const cs = Array.from({ length: N + 1 }, (_, j) => F.c(j));
    const mix = (a: number[], b: number[], s: number) => a.map((v, j) => v + (b[j] - v) * s);
    for (let py = 0; py < Hh; py++) {
      for (let px = 0; px < W; px++) {
        const x = -span + (px / dpr) * k, y = y0 - (py / dpr) * k;
        let sr = 0, si = 0, pr = 1, pi = 0;
        for (let j = 0; j <= N; j++) { sr += cs[j] * pr; si += cs[j] * pi; const t = pr * x - pi * y; pi = pr * y + pi * x; pr = t; }
        const [fr, fi] = F.f([x, y]);
        const err = Math.hypot(sr - fr, si - fi) / (1 + Math.hypot(fr, fi));
        const l = Math.log10(err + 1e-16);
        const col = l < -3 ? blue : l < 0 ? mix(blue, paper, (l + 3) / 3) : mix(paper, red, Math.min(0.75, l / 2));
        const i = (py * W + px) * 4;
        img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [w, h, key, N]); // eslint-disable-line react-hooks/exhaustive-deps
  const X = (x: number) => (x + span) / k, Y = (y: number) => (y0 - y) / k;
  return (
    <Frame caption={`Elk punt z in het complexe vlak. Blauw: de reeks met ${N} termen zit vlak bij ${F.label}. Rood: ver ernaast. De zwarte kruisjes zijn punten waar de functie zelf oneindig wordt of niet bestaat.`}>
      <div ref={ref} style={{ position: 'relative' }}>
        <canvas ref={cv} className="fig" style={{ height: h }} role="img" aria-label={`Waar de reeks van ${F.label} met ${N} termen klopt`} />
        <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }} aria-hidden="true">
          <line x1={0} x2={w} y1={Y(0)} y2={Y(0)} stroke="var(--ink-3)" strokeWidth={1} />
          <line x1={X(0)} x2={X(0)} y1={0} y2={h} stroke="var(--ink-3)" strokeWidth={1} />
          {Number.isFinite(F.R) && <circle cx={X(0)} cy={Y(0)} r={F.R / k} fill="none" stroke="var(--ink)" strokeWidth={1.6} strokeDasharray="5 4" />}
          {F.poles.map(([px, py], i) => <g key={i} stroke="var(--ink)" strokeWidth={2.6}><line x1={X(px) - 6} x2={X(px) + 6} y1={Y(py) - 6} y2={Y(py) + 6} /><line x1={X(px) - 6} x2={X(px) + 6} y1={Y(py) + 6} y2={Y(py) - 6} /></g>)}
          <text x={X(1) + 3} y={Y(0) + 14} style={{ fontSize: 11, fill: 'var(--ink)' }}>1</text>
          <text x={X(0) + 5} y={Y(1) - 4} style={{ fontSize: 11, fill: 'var(--ink)' }}>i</text>
        </svg>
      </div>
      <div className="readout"><span>convergentiestraal: <b>{Number.isFinite(F.R) ? F.R : '∞'}</b></span></div>
      <div className="controls"><Slider id="pd-n" label="aantal termen" value={N} min={1} max={40} step={1} onChange={setN} show={String(N)} /></div>
      <Seg options={Object.entries(PS).map(([v, s]) => ({ v, label: s.label }))} value={key} onChange={setKey} />
    </Frame>
  );
}

// ---------- FFT ----------

/** Splits steeds in even en oneven plaatsen; daaronder: wat het scheelt in rekenwerk. */
export function FftSplit() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [lvl, setLvl] = useState(1);
  const [logN, setLogN] = useState(10);
  const levels: number[][][] = [[[0, 1, 2, 3, 4, 5, 6, 7]]];
  for (let l = 1; l <= 3; l++) levels.push(levels[l - 1].flatMap((g) => [g.filter((_, i) => i % 2 === 0), g.filter((_, i) => i % 2 === 1)]));
  const row = 46, h = 14 + (lvl + 1) * row;
  const cell = Math.min(34, (w - 20) / 9.5);
  const N = 2 ** logN, direct = N * N, fast = (N / 2) * logN;
  return (
    <Frame caption="Bovenaan acht meetwaarden. Elke rij splitst elk groepje in de even en de oneven plaatsen. Na drie keer splitsen blijven losse getallen over: van een enkel getal is de DFT dat getal zelf.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Splitsing van acht meetwaarden, ${lvl} niveaus`}>
          {levels.slice(0, lvl + 1).map((groups, l) => {
            const gap = groups.length > 1 ? Math.min(14, (w - 8 * cell) / (groups.length - 1 || 1)) : 0;
            const total = 8 * cell + gap * (groups.length - 1);
            let x = (w - total) / 2;
            return groups.map((g, gi) => {
              const gx = x;
              x += g.length * cell + gap;
              return (
                <g key={l + '-' + gi}>
                  <rect x={gx} y={10 + l * row} width={g.length * cell - 2} height={30} rx={5} fill={l === lvl ? 'var(--red-fill)' : 'var(--paper-3)'} stroke={l === lvl ? 'var(--red)' : 'var(--line)'} />
                  {g.map((v, vi) => <text key={v} x={gx + (vi + 0.5) * cell - 1} y={30 + l * row} textAnchor="middle" style={{ fontSize: 13, fontWeight: 700, fill: 'var(--ink)' }}>x{v}</text>)}
                </g>
              );
            });
          })}
        </svg>
      </div>
      <div className="controls"><Slider id="fft-l" label="keer gesplitst" value={lvl} min={0} max={3} step={1} onChange={setLvl} show={String(lvl)} /></div>
      <div className="readout">
        <span>N = 2<sup>{logN}</sup> = <b>{N.toLocaleString('nl-NL')}</b></span>
        <span>direct: N² = <b>{direct.toLocaleString('nl-NL')}</b> vermenigvuldigingen</span>
        <span>FFT: (N/2)·log₂N = <b className="r">{fast.toLocaleString('nl-NL')}</b>, ruim {Math.floor(direct / fast).toLocaleString('nl-NL')} keer minder</span>
      </div>
      <div className="controls"><Slider id="fft-n" label="log₂ N" value={logN} min={3} max={20} step={1} onChange={setLogN} show={String(logN)} /></div>
    </Frame>
  );
}

// ---------- warmte en golven ----------

const PROFILES: Record<string, { label: string; b: (k: number) => number }> = {
  blok: { label: 'blok', b: (k) => (2 / (k * Math.PI)) * (Math.cos(0.3 * k * Math.PI) - Math.cos(0.7 * k * Math.PI)) },
  getokkeld: { label: 'getokkeld', b: (k) => (2 * Math.sin(k * Math.PI * 0.3)) / (k * k * Math.PI * Math.PI * 0.3 * 0.7) },
};

/** Een staaf die afkoelt (warmte) of een snaar die trilt (golf), als som van sinussen. */
export function Heat({ mode0 = 'warmte', profile0 = 'blok' }: { mode0?: 'warmte' | 'snaar'; profile0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [prof, setProf] = useState(profile0);
  const [t, setT] = useState(0);
  const [play, setPlay] = useState(false);
  const tmax = mode === 'warmte' ? 2 : 4;
  useInterval(() => {
    const nt = t + tmax / 200;
    if (nt <= tmax) setT(nt);
    else if (mode === 'warmte') { setT(tmax); setPlay(false); }
    else setT(0);
  }, play ? 40 : null);
  const P = PROFILES[prof] ?? PROFILES.blok;
  const M = 60, D = 0.1;
  const amp = (k: number) => P.b(k) * (mode === 'warmte' ? Math.exp(-k * k * Math.PI * Math.PI * D * t) : Math.cos(k * Math.PI * 0.5 * t));
  const amps = Array.from({ length: M }, (_, i) => amp(i + 1));
  const u = (x: number) => amps.reduce((s, a, i) => s + a * Math.sin((i + 1) * Math.PI * x), 0);
  const h = 190;
  const sx = scale([0, 1], [12, w - 12]), sy = scale(mode === 'warmte' ? [-0.5, 1.15] : [-1.15, 1.15], [h - 8, 8]);
  const bw = Math.min(40, (w - 40) / 6 - 6), bh = 60;
  const reduce = reduceMotion();
  return (
    <Frame caption={mode === 'warmte' ? 'Een staaf met de uiteinden in ijs. Rood: de temperatuur. Elke sinus eronder krimpt, en hoe sneller hij golft, hoe sneller hij verdwijnt.' : 'Een gespannen snaar. Elke sinus trilt op zijn eigen frequentie: 1, 2, 3, … keer de grondtoon.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={mode === 'warmte' ? 'Temperatuur in een staaf' : 'Trillende snaar'}>
          <line className="ax" x1={sx(0)} x2={sx(1)} y1={sy(0)} y2={sy(0)} />
          {[1, 2, 3].map((k) => <path key={k} d={fnPath((x) => amps[k - 1] * Math.sin(k * Math.PI * x), sx, sy, 120)} fill="none" stroke="var(--blue)" strokeWidth={1.2} opacity={0.6} />)}
          <path className="f1" d={fnPath(u, sx, sy, 300)} />
          <circle cx={sx(0)} cy={sy(0)} r={4} fill="var(--ink)" /><circle cx={sx(1)} cy={sy(0)} r={4} fill="var(--ink)" />
        </svg>
        <svg width={w} height={bh + 20} role="img" aria-label="Grootte van de eerste zes sinussen" className="fig">
          {amps.slice(0, 6).map((a, i) => {
            const x = 20 + i * (bw + 6), v = Math.min(1, Math.abs(a) / 0.9);
            return <g key={i}><rect x={x} y={bh - v * bh + 4} width={bw} height={v * bh} fill="var(--blue)" opacity={0.75} /><text x={x + bw / 2} y={bh + 17} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>k = {i + 1}</text></g>;
          })}
        </svg>
      </div>
      <div className="controls">
        <Slider id="heat-t" label="tijd" value={t} min={0} max={tmax} step={tmax / 200} onChange={(v) => { setPlay(false); setT(v); }} show={fmt(t, 2)} />
      </div>
      {!reduce && <div className="seg"><button onClick={() => { if (!play && t >= tmax) setT(0); setPlay(!play); }}>{play ? 'Pauze' : 'Afspelen'}</button></div>}
      <Seg options={[{ v: 'blok', label: 'Blok' }, { v: 'getokkeld', label: 'Getokkeld' }]} value={prof} onChange={(v) => { setProf(v); setT(0); }} />
      <Seg options={[{ v: 'warmte', label: 'Warmte' }, { v: 'snaar', label: 'Snaar' }]} value={mode} onChange={(v) => { setMode(v); setT(0); setPlay(false); }} />
    </Frame>
  );
}
