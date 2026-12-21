import { useEffect, useRef, useState } from 'react';
import { cssColor, fmt, reduceMotion, scale, Seg, Slider, useDrag, useInterval, useWidth, Frame } from './kit';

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

// ---------- conforme afbeeldingen ----------

type FnKey = 'i' | 'kwadraat' | 'omgekeerd' | 'exp';
const FNS: Record<FnKey, { label: string; f: (z: C) => C; src: [number, number, number, number]; view: [number, number, number, number]; text: string }> = {
  i: { label: 'i·z', f: ([x, y]) => [-y, x], src: [-1, 1, -1, 1], view: [-1.7, 1.7, -1.7, 1.7], text: 'vermenigvuldigen met i: alles draait een kwartslag' },
  kwadraat: { label: 'z²', f: ([x, y]) => [x * x - y * y, 2 * x * y], src: [0, 1.2, 0, 1.2], view: [-1.7, 1.7, -0.4, 3.0], text: 'kwadrateren: hoeken vanuit 0 verdubbelen, afstanden worden gekwadrateerd' },
  omgekeerd: { label: '1/z', f: ([x, y]) => { const d = x * x + y * y; return [x / d, -y / d]; }, src: [0.4, 1.6, -0.6, 0.6], view: [-0.3, 2.7, -1.6, 1.6], text: '1/z: dichtbij 0 wordt ver weg, rechte lijnen worden cirkels' },
  exp: { label: 'eᶻ', f: ([x, y]) => [Math.exp(x) * Math.cos(y), Math.exp(x) * Math.sin(y)], src: [-1, 1, 0, Math.PI], view: [-3, 3, -0.6, 3], text: 'eᶻ: horizontale lijnen worden stralen, verticale lijnen halve cirkels' },
};

/** Een rooster in het complexe vlak, vervormd door een functie. De schuif loopt van z naar f(z). */
export function Conformal({ fn0 = 'kwadraat' }: { fn0?: FnKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [fk, setFk] = useState<FnKey>(fn0);
  const [t, setT] = useState(1);
  const F = FNS[fk];
  const [x0, x1, y0, y1] = F.view;
  const h = Math.round(Math.min(360, (w * (y1 - y0)) / (x1 - x0)));
  const k = Math.min((w - 8) / (x1 - x0), (h - 8) / (y1 - y0));
  const ox = (w - k * (x1 - x0)) / 2, oy = (h - k * (y1 - y0)) / 2;
  const P = ([x, y]: C) => `${(ox + (x - x0) * k).toFixed(1)} ${(oy + (y1 - y) * k).toFixed(1)}`;
  const map = (z: C): C => { const fz = F.f(z); return [(1 - t) * z[0] + t * fz[0], (1 - t) * z[1] + t * fz[1]]; };
  const [a0, a1, b0, b1] = F.src;
  const N = 6, S = 48;
  const line = (pt: (s: number) => C) => Array.from({ length: S + 1 }, (_, i) => (i ? 'L' : 'M') + P(map(pt(i / S)))).join('');
  const hor = Array.from({ length: N + 1 }, (_, j) => line((s) => [a0 + s * (a1 - a0), b0 + (j / N) * (b1 - b0)]));
  const ver = Array.from({ length: N + 1 }, (_, j) => line((s) => [a0 + (j / N) * (a1 - a0), b0 + s * (b1 - b0)]));
  // één vakje inkleuren om te zien dat de hoeken recht blijven
  const ca = a0 + (2 / N) * (a1 - a0), cb = b0 + (3 / N) * (b1 - b0), da = (a1 - a0) / N, db = (b1 - b0) / N;
  const cell = [line((s) => [ca + s * da, cb]), line((s) => [ca + da, cb + s * db]), line((s) => [ca + da - s * da, cb + db]), line((s) => [ca, cb + db - s * db])].map((d, i) => (i ? d.replace('M', 'L') : d)).join('') + 'Z';
  return (
    <Frame caption="Blauw: horizontale lijnen, rood: verticale lijnen. Schuif van 0 (het oorspronkelijke rooster) naar 1 (het beeld onder de functie).">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Rooster onder ${F.label}`}>
          <line className="ax" x1={0} x2={w} y1={oy + y1 * k} y2={oy + y1 * k} />
          <line className="ax" y1={0} y2={h} x1={ox - x0 * k} x2={ox - x0 * k} />
          <path d={cell} fill="var(--red-fill)" stroke="none" />
          {hor.map((d, i) => <path key={'h' + i} d={d} fill="none" stroke="var(--blue)" strokeWidth={1.6} />)}
          {ver.map((d, i) => <path key={'v' + i} d={d} fill="none" stroke="var(--red)" strokeWidth={1.6} />)}
        </svg>
      </div>
      <div className="controls">
        <Seg options={(Object.keys(FNS) as FnKey[]).map((v) => ({ v, label: FNS[v].label }))} value={fk} onChange={(v) => { setFk(v); setT(1); }} />
        <Slider id="conf-t" label="van z naar f(z)" value={t} min={0} max={1} step={0.01} onChange={setT} show={fmt(t, 2)} />
      </div>
      <div className="readout"><span>{F.text}</span></div>
    </Frame>
  );
}

// ---------- Juliaverzameling ----------

const JULIA: Record<string, { label: string; c: C }> = {
  nul: { label: 'c = 0', c: [0, 0] },
  min1: { label: 'c = −1', c: [-1, 0] },
  konijn: { label: 'konijn', c: [-0.123, 0.745] },
  dendriet: { label: 'c = i', c: [0, 1] },
  stof: { label: 'stof', c: [-0.75, 0.2] },
};

/** Gevulde Juliaverzameling van z ↦ z² + c: zwart blijft begrensd. */
export function Julia({ c0 = 'konijn' }: { c0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const cv = useRef<HTMLCanvasElement>(null);
  const [c, setC] = useState<C>((JULIA[c0] ?? JULIA.konijn).c);
  const h = Math.round(Math.min(360, Math.max(220, w * 0.8)));
  const iter = 120;
  useEffect(() => {
    const el = cv.current!;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const W = Math.round(w * dpr), Hh = Math.round(h * dpr);
    el.width = W; el.height = Hh;
    const ctx = el.getContext('2d')!;
    const img = ctx.createImageData(W, Hh);
    const parse = (s: string) => (s.match(/\d+(\.\d+)?/g) ?? ['0', '0', '0']).slice(0, 3).map(Number);
    const ink = parse(cssColor(el, '--ink')), red = parse(cssColor(el, '--red')), paper = parse(cssColor(el, '--paper-2')), blue = parse(cssColor(el, '--blue'));
    const k = 3.2 / Hh;
    for (let py = 0; py < Hh; py++) {
      for (let px = 0; px < W; px++) {
        let x = (px - W / 2) * k, y = (Hh / 2 - py) * k, n = 0;
        while (n < iter && x * x + y * y <= 4) { const xt = x * x - y * y + c[0]; y = 2 * x * y + c[1]; x = xt; n++; }
        const i = (py * W + px) * 4;
        let col: number[];
        if (n >= iter) col = ink;
        else {
          const u = Math.sqrt(n / iter);
          const mix = (a: number[], b: number[], s: number) => a.map((v, j) => v + (b[j] - v) * s);
          col = u < 0.5 ? mix(paper, blue, u * 2) : mix(blue, red, (u - 0.5) * 2);
        }
        img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [w, h, c]);
  let zx = 0, zy = 0, esc = -1;
  for (let n = 0; n < 500; n++) { const xt = zx * zx - zy * zy + c[0]; zy = 2 * zx * zy + c[1]; zx = xt; if (zx * zx + zy * zy > 4) { esc = n + 1; break; } }
  const preset = Object.keys(JULIA).find((key) => JULIA[key].c[0] === c[0] && JULIA[key].c[1] === c[1]) ?? '';
  return (
    <Frame caption="Elk punt is een startwaarde z₀. Zwart: de reeks z₀, z₀² + c, … blijft begrensd. Kleur: hoe snel de reeks wegvliegt.">
      <div ref={ref}><canvas ref={cv} className="fig" style={{ height: h }} role="img" aria-label={`Juliaverzameling voor c = ${fmt(c[0], 3)} + ${fmt(c[1], 3)}i`} /></div>
      <div className="controls">
        <Seg options={Object.keys(JULIA).map((v) => ({ v, label: JULIA[v].label }))} value={preset} onChange={(v) => setC(JULIA[v].c)} />
        <Slider id="jul-re" label="reëel deel van c" value={c[0]} min={-1.5} max={0.5} step={0.005} onChange={(v) => setC([v, c[1]])} show={fmt(c[0], 3)} />
        <Slider id="jul-im" label="imaginair deel van c" value={c[1]} min={-1} max={1} step={0.005} onChange={(v) => setC([c[0], v])} show={fmt(c[1], 3)} />
      </div>
      <div className="readout">
        <span>c = <b>{fmt(c[0], 3)} {c[1] < 0 ? '−' : '+'} {fmt(Math.abs(c[1]), 3)}i</b></span>
        <span>{esc < 0 ? <>0 blijft begrensd: <b className="bl">c ligt in Mandelbrot</b>, de verzameling hangt aan elkaar</> : <>0 vliegt weg na {esc} stappen: <b className="r">c ligt buiten Mandelbrot</b>, de verzameling valt uiteen in stof</>}</span>
      </div>
    </Frame>
  );
}

// ---------- fasoren ----------

/** Draaiende pijlen: de schaduw op de reële as is een golf. Twee golven optellen = pijlen optellen. */
export function Phasor({ two0 = false }: { two0?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [two, setTwo] = useState(two0);
  const [phi, setPhi] = useState(90);
  const [t, setT] = useState(0.1);
  const [play, setPlay] = useState(false);
  useInterval(() => setT((v) => (v + 0.01) % 1), play ? 40 : null);
  const h = 210;
  const R = 46, cx = 70, cy = h / 2;
  const gx0 = 150, gx1 = w - 10;
  const amp = two ? 2 : 1;
  const sy = (v: number) => cy - (v / amp) * R;
  const th = 2 * Math.PI * t, p = (phi * Math.PI) / 180;
  const A: C = [Math.cos(th), Math.sin(th)];
  const B: C = [Math.cos(th + p), Math.sin(th + p)];
  const S: C = two ? [A[0] + B[0], A[1] + B[1]] : A;
  const rs = R / amp;
  // de pijlen staan op hun kant: reëel deel omhoog, zodat de schaduw op de golfas valt
  const pt = (z: C): [number, number] => [cx - z[1] * rs, cy - z[0] * rs];
  const wave = (f: (s: number) => number) => Array.from({ length: 121 }, (_, i) => { const s = i / 120; return `${i ? 'L' : 'M'}${(gx0 + s * (gx1 - gx0)).toFixed(1)} ${sy(f(s)).toFixed(1)}`; }).join('');
  const arrow = (from: [number, number], to: [number, number], color: string, wdt: number) => <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={color} strokeWidth={wdt} strokeLinecap="round" />;
  const sumAmp = 2 * Math.abs(Math.cos(p / 2));
  const reduce = reduceMotion();
  return (
    <Frame caption={two ? 'De blauwe en rode pijl draaien even snel rond; hun som (zwart) ook. De hoogte van elke pijlpunt is de spanning op dat moment.' : 'Een pijl draait rond. De hoogte van de pijlpunt, uitgezet tegen de tijd, is een golf.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={two ? `Som van twee golven met faseverschil ${phi} graden: amplitude ${fmt(sumAmp, 2)}` : 'Draaiende pijl en golf'}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--line)" />
          <line className="ax" x1={cx - R - 8} x2={cx + R + 8} y1={cy} y2={cy} />
          <line className="ax" x1={cx} x2={cx} y1={cy - R - 8} y2={cy + R + 8} />
          <line className="ax" x1={gx0} x2={gx1} y1={cy} y2={cy} />
          {arrow([cx, cy], pt(A), 'var(--blue)', 3)}
          {two && arrow(pt(A), pt(S), 'var(--red)', 3)}
          {two && arrow([cx, cy], pt(S), 'var(--ink)', 2.4)}
          <line x1={pt(S)[0]} x2={gx0 + t * (gx1 - gx0)} y1={pt(S)[1]} y2={sy(S[0])} stroke="var(--ink-3)" strokeDasharray="3 4" />
          <path d={wave((s) => Math.cos(2 * Math.PI * s))} className="f2" />
          {two && <path d={wave((s) => Math.cos(2 * Math.PI * s + p))} className="f1" style={{ strokeWidth: 2 }} />}
          {two && <path d={wave((s) => Math.cos(2 * Math.PI * s) + Math.cos(2 * Math.PI * s + p))} fill="none" stroke="var(--ink)" strokeWidth={2.4} />}
          <circle cx={gx0 + t * (gx1 - gx0)} cy={sy(S[0])} r={5} fill="var(--ink)" />
        </svg>
      </div>
      <div className="controls">
        <Seg options={[{ v: 'een', label: 'één golf' }, { v: 'twee', label: 'twee golven' }]} value={two ? 'twee' : 'een'} onChange={(v) => setTwo(v === 'twee')} />
        <Slider id="fas-t" label="tijd (deel van een rondje)" value={t} min={0} max={0.99} step={0.01} onChange={(v) => { setPlay(false); setT(v); }} show={fmt(t, 2)} />
        {two && <Slider id="fas-phi" label="faseverschil" value={phi} min={0} max={360} step={5} onChange={setPhi} show={`${phi}°`} />}
        {!reduce && <button className="btn ghost" onClick={() => setPlay(!play)}>{play ? 'pauze' : 'laat draaien'}</button>}
      </div>
      {two && <div className="readout"><span>amplitude van de som: <b>{fmt(sumAmp, 2)}</b></span></div>}
    </Frame>
  );
}
