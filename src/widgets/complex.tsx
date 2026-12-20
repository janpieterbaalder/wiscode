import { useEffect, useRef, useState } from 'react';
import { cssColor, fmt, scale, Seg, Slider, useDrag, useWidth, Frame } from './kit';

type C = [number, number];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const abs = (a: C) => Math.hypot(a[0], a[1]);
const arg = (a: C) => Math.atan2(a[1], a[0]);
const deg = (r: number) => (r * 180) / Math.PI;
const cstr = (z: C) => `${fmt(z[0])} ${z[1] < 0 ? '−' : '+'} ${fmt(Math.abs(z[1]))}i`;

function Plane({ w, h, span, children, svgRef }: { w: number; h: number; span: number; children: (sx: ReturnType<typeof scale>, sy: ReturnType<typeof scale>) => React.ReactNode; svgRef?: React.RefObject<SVGSVGElement | null> }) {
  const aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]);
  const sy = scale([-span, span], [h, 0]);
  const ticks = [];
  for (let k = Math.ceil(-span * aspect); k <= span * aspect; k++) if (k) ticks.push(<text key={'x' + k} x={sx(k)} y={sy(0) + 15} textAnchor="middle">{k}</text>);
  for (let k = Math.ceil(-span); k <= span; k++) if (k) ticks.push(<text key={'y' + k} x={sx(0) - 6} y={sy(k) + 4} textAnchor="end">{k}i</text>);
  return (
    <svg ref={svgRef} className="fig" width={w} height={h} role="img" aria-label="Complexe vlak">
      <g className="grid">
        {Array.from({ length: Math.ceil(2 * span * aspect) + 1 }, (_, i) => Math.ceil(-span * aspect) + i).map((k) => <line key={'gx' + k} x1={sx(k)} x2={sx(k)} y1={0} y2={h} />)}
        {Array.from({ length: Math.ceil(2 * span) + 1 }, (_, i) => Math.ceil(-span) + i).map((k) => <line key={'gy' + k} y1={sy(k)} y2={sy(k)} x1={0} x2={w} />)}
      </g>
      <line className="ax" x1={0} x2={w} y1={sy(0)} y2={sy(0)} />
      <line className="ax" y1={0} y2={h} x1={sx(0)} x2={sx(0)} />
      {ticks}
      {children(sx, sy)}
    </svg>
  );
}

/** Vermenigvuldigen = draaien en schalen. */
export function ComplexMul({ z0 = [1.5, 1], w0 = [0.5, 1.2] }: { z0?: C; w0?: C }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [z, setZ] = useState<C>(z0);
  const [v, setV] = useState<C>(w0);
  const h = Math.round(Math.min(420, Math.max(260, w * 0.66)));
  const span = 3.2;
  const aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]), sy = scale([-span, span], [h, 0]);
  const snap = (x: number) => Math.round(x * 10) / 10;
  const drag = useDrag(svg, (x, y, id) => { const p: C = [snap(sx.inv(x)), snap(sy.inv(y))]; if (id === 'z') setZ(p); else setV(p); });
  const p = mul(z, v);
  const arc = (r: number, a0: number, a1: number, col: string) => {
    const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return <path d={`M${sx(r * Math.cos(a0))} ${sy(r * Math.sin(a0))}A${sx(r) - sx(0)} ${sx(r) - sx(0)} 0 ${large} ${sweep} ${sx(r * Math.cos(a1))} ${sy(r * Math.sin(a1))}`} fill="none" stroke={col} strokeWidth={2} />;
  };
  return (
    <Frame caption="Sleep z (rood) en w (blauw). Het product z·w is zwart: de hoeken tellen op, de lengtes vermenigvuldigen.">
      <div ref={ref}>
        <Plane w={w} h={h} span={span} svgRef={svg}>{(sx2, sy2) => (<>
          {arc(0.55, 0, arg(z), 'var(--red)')}
          {arc(0.8, arg(z), arg(z) + arg(v), 'var(--blue)')}
          <line x1={sx2(0)} y1={sy2(0)} x2={sx2(z[0])} y2={sy2(z[1])} stroke="var(--red)" strokeWidth={3} />
          <line x1={sx2(0)} y1={sy2(0)} x2={sx2(v[0])} y2={sy2(v[1])} stroke="var(--blue)" strokeWidth={3} />
          <line x1={sx2(0)} y1={sy2(0)} x2={sx2(p[0])} y2={sy2(p[1])} stroke="var(--ink)" strokeWidth={3.5} />
          <circle cx={sx2(p[0])} cy={sy2(p[1])} r={6} fill="var(--ink)" />
          <circle cx={sx2(z[0])} cy={sy2(z[1])} r={8} className="handle r" />
          <circle cx={sx2(v[0])} cy={sy2(v[1])} r={8} className="handle b" />
          <circle cx={sx2(z[0])} cy={sy2(z[1])} r={22} className="hit" {...drag('z')} />
          <circle cx={sx2(v[0])} cy={sy2(v[1])} r={22} className="hit" {...drag('w')} />
        </>)}</Plane>
      </div>
      <div className="readout">
        <span className="r">z = <b>{cstr(z)}</b> (|z| {fmt(abs(z))}, {fmt(deg(arg(z)), 0)}°)</span>
        <span className="bl">w = <b>{cstr(v)}</b> (|w| {fmt(abs(v))}, {fmt(deg(arg(v)), 0)}°)</span>
        <span>z·w = <b>{cstr(p)}</b> (|zw| {fmt(abs(p))}, {fmt(deg(arg(p)), 0)}°)</span>
      </div>
    </Frame>
  );
}

/** n-de eenheidswortels en machten van z. */
export function Roots({ n0 = 5, mode0 = 'roots' }: { n0?: number; mode0?: 'roots' | 'powers' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [n, setN] = useState(n0);
  const [mode, setMode] = useState(mode0);
  const [z, setZ] = useState<C>([0.95, 0.35]);
  const h = Math.round(Math.min(400, Math.max(260, w * 0.62)));
  const span = 1.7;
  const aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]), sy = scale([-span, span], [h, 0]);
  const drag = useDrag(svg, (x, y) => setZ([sx.inv(x), sy.inv(y)]));
  const pts: C[] = mode === 'roots'
    ? Array.from({ length: n }, (_, k) => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)])
    : Array.from({ length: n + 1 }, (_, k) => { let p: C = [1, 0]; for (let i = 0; i < k; i++) p = mul(p, z); return p; });
  return (
    <Frame caption={mode === 'roots' ? `De ${n} oplossingen van zⁿ = 1 liggen als een regelmatige ${n}-hoek op de eenheidscirkel.` : 'Sleep z: binnen de cirkel spiraalt zᵏ naar 0, erbuiten naar oneindig.'}>
      <div ref={ref}>
        <Plane w={w} h={h} span={span} svgRef={svg}>{(px, py) => (<>
          <circle cx={px(0)} cy={py(0)} r={px(1) - px(0)} fill="none" stroke="var(--ink)" strokeWidth={1.4} />
          {mode === 'roots' && <polygon points={pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')} fill="color-mix(in srgb, var(--blue) 12%, transparent)" stroke="var(--blue)" strokeWidth={1.5} />}
          {mode === 'powers' && <polyline points={pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')} fill="none" stroke="var(--red)" strokeWidth={1.8} />}
          {pts.map((p, k) => <g key={k}><circle cx={px(p[0])} cy={py(p[1])} r={k === 0 ? 7 : 5.5} fill={k === 0 ? 'var(--ink)' : mode === 'roots' ? 'var(--blue)' : 'var(--red)'} />{(mode === 'roots' || k < 7) && <text x={px(p[0] * 1.13)} y={py(p[1] * 1.13) + 4} textAnchor="middle">{mode === 'roots' ? `ω${toSub(k)}` : `z${toSup(k)}`}</text>}</g>)}
          {mode === 'powers' && (<><circle cx={px(z[0])} cy={py(z[1])} r={8} className="handle r" /><circle cx={px(z[0])} cy={py(z[1])} r={22} className="hit" {...drag('z')} /></>)}
        </>)}</Plane>
      </div>
      {mode === 'powers' && <div className="readout"><span>z = <b>{cstr(z)}</b></span><span>|z| = <b>{fmt(abs(z), 3)}</b></span><span>hoek = <b>{fmt(deg(arg(z)), 1)}°</b></span></div>}
      <div className="controls"><Slider id="roots-n" label={mode === 'roots' ? 'n' : 'aantal machten'} value={n} min={2} max={mode === 'roots' ? 16 : 40} step={1} onChange={setN} show={String(n)} /></div>
      <Seg options={[{ v: 'roots', label: 'Eenheidswortels' }, { v: 'powers', label: 'Machten van z' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}
const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const toSub = (k: number) => String(k).split('').map((d) => SUB[+d]).join('');
const toSup = (k: number) => String(k).split('').map((d) => SUP[+d]).join('');

/** (1 + iθ/n)ⁿ → e^{iθ}: Eulers formule als limiet. */
export function EulerLimit({ theta0 = Math.PI }: { theta0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(4);
  const [th, setTh] = useState(theta0);
  const h = Math.round(Math.min(400, Math.max(260, w * 0.62)));
  const span = 1.9;
  const step: C = [1, th / n];
  const pts: C[] = [[1, 0]];
  for (let k = 0; k < n; k++) pts.push(mul(pts[pts.length - 1], step));
  const end = pts[pts.length - 1];
  return (
    <Frame caption="Elke stap vermenigvuldigt met (1 + iθ/n): een klein beetje draaien. Hoe meer stappen, hoe dichter je op de cirkel blijft.">
      <div ref={ref}>
        <Plane w={w} h={h} span={span}>{(px, py) => (<>
          <circle cx={px(0)} cy={py(0)} r={px(1) - px(0)} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" />
          <polyline points={pts.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')} fill="none" stroke="var(--red)" strokeWidth={2.2} />
          {n <= 40 && pts.map((p, k) => <circle key={k} cx={px(p[0])} cy={py(p[1])} r={3} fill="var(--red)" />)}
          <circle cx={px(Math.cos(th))} cy={py(Math.sin(th))} r={7} fill="none" stroke="var(--blue)" strokeWidth={2.5} />
          <circle cx={px(end[0])} cy={py(end[1])} r={6} fill="var(--ink)" />
        </>)}</Plane>
      </div>
      <div className="readout">
        <span>(1 + iθ/n)ⁿ = <b>{cstr(end)}</b></span>
        <span className="bl">e<sup>iθ</sup> = <b>{cstr([Math.cos(th), Math.sin(th)])}</b></span>
      </div>
      <div className="controls">
        <Slider id="eul-n" label="n (stappen)" value={n} min={1} max={200} step={1} onChange={setN} show={String(n)} />
        <Slider id="eul-t" label="θ" value={th} min={0} max={2 * Math.PI} step={0.01} onChange={setTh} />
      </div>
    </Frame>
  );
}

/** Mandelbrotverzameling: tik om in te zoomen. */
export function Mandelbrot({ maxIter0 = 80 }: { maxIter0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const cv = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState({ cx: -0.6, cy: 0, r: 1.6 });
  const [iter, setIter] = useState(maxIter0);
  const [orbit, setOrbit] = useState<C[] | null>(null);
  const h = Math.round(Math.min(440, Math.max(240, w * 0.66)));
  useEffect(() => {
    const c = cv.current!;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const W = Math.round(w * dpr), Hh = Math.round(h * dpr);
    c.width = W; c.height = Hh;
    const ctx = c.getContext('2d')!;
    const img = ctx.createImageData(W, Hh);
    const parse = (s: string) => (s.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
    const ink = parse(cssColor(c, '--ink')), red = parse(cssColor(c, '--red')), paper = parse(cssColor(c, '--paper-2')), blue = parse(cssColor(c, '--blue'));
    const scaleK = (2 * view.r) / Hh;
    for (let py = 0; py < Hh; py++) {
      const y0 = view.cy + (Hh / 2 - py) * scaleK;
      for (let px = 0; px < W; px++) {
        const x0 = view.cx + (px - W / 2) * scaleK;
        let x = 0, y = 0, k = 0;
        while (k < iter && x * x + y * y <= 4) { const xt = x * x - y * y + x0; y = 2 * x * y + y0; x = xt; k++; }
        const i = (py * W + px) * 4;
        let col: number[];
        if (k >= iter) col = ink;
        else {
          const t = Math.sqrt(k / iter);
          const mix = (a: number[], b: number[], u: number) => a.map((v, j) => v + (b[j] - v) * u);
          col = t < 0.5 ? mix(paper, blue, t * 2) : mix(blue, red, (t - 0.5) * 2);
        }
        img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    if (orbit) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5 * dpr; ctx.beginPath();
      orbit.forEach(([x, y], k) => { const X = W / 2 + (x - view.cx) / scaleK, Y = Hh / 2 - (y - view.cy) / scaleK; if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
    }
  }, [w, h, view, iter, orbit]);
  const toC = (e: React.MouseEvent): C => {
    const r = cv.current!.getBoundingClientRect();
    const k = (2 * view.r) / r.height;
    return [view.cx + (e.clientX - r.left - r.width / 2) * k, view.cy + (r.height / 2 - (e.clientY - r.top)) * k];
  };
  const [mode, setMode] = useState<'zoom' | 'orbit'>('zoom');
  return (
    <Frame caption={mode === 'zoom' ? 'Tik om 3× in te zoomen op dat punt. Zwart: de reeks z ↦ z² + c blijft begrensd.' : 'Tik een punt c aan: de witte lijn is de baan 0, c, c² + c, …'}>
      <div ref={ref}>
        <canvas
          ref={cv}
          className="fig"
          style={{ height: h }}
          onClick={(e) => {
            const c = toC(e);
            if (mode === 'zoom') { setOrbit(null); setView((v) => ({ cx: c[0], cy: c[1], r: v.r / 3 })); }
            else { const o: C[] = [[0, 0]]; for (let k = 0; k < 60; k++) { const [x, y] = o[o.length - 1]; o.push([x * x - y * y + c[0], 2 * x * y + c[1]]); if (x * x + y * y > 16) break; } setOrbit(o); }
          }}
          role="img"
          aria-label="Mandelbrotverzameling"
        />
      </div>
      <div className="readout"><span>midden = <b>{fmt(view.cx, 5)} {view.cy < 0 ? '−' : '+'} {fmt(Math.abs(view.cy), 5)}i</b></span><span>vergroting = <b>{fmt(1.6 / view.r, 0)}×</b></span></div>
      <div className="controls"><Slider id="mb-it" label="max. iteraties" value={iter} min={20} max={600} step={10} onChange={setIter} show={String(iter)} /></div>
      <div className="seg">
        <button aria-pressed={mode === 'zoom'} onClick={() => setMode('zoom')}>Inzoomen</button>
        <button aria-pressed={mode === 'orbit'} onClick={() => setMode('orbit')}>Baan tonen</button>
        <button onClick={() => { setView({ cx: -0.6, cy: 0, r: 1.6 }); setOrbit(null); }}>Terug</button>
      </div>
    </Frame>
  );
}
