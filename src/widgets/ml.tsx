import { useMemo, useRef, useState } from 'react';
import { compile1 } from '../lib/expr';
import { Axes, fmt, fnPath, scale, Slider, useDrag, useWidth, Frame } from './kit';

type P = [number, number];

/** Kleinste kwadraten: sleep punten, de lijn volgt. */
export function Regression({ pts0 = [[1, 1.4], [2, 2.1], [3, 2.4], [4, 3.8], [5, 4.1], [6, 4.6], [7, 6.2]] as P[], manual0 = false }: { pts0?: P[]; manual0?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [pts, setPts] = useState<P[]>(pts0);
  const [manual, setManual] = useState(manual0);
  const [mw, setMw] = useState(0.5);
  const [mb, setMb] = useState(1);
  const h = Math.round(Math.min(380, Math.max(240, w * 0.6)));
  const sx = scale([0, 8], [24, w - 8]), sy = scale([0, 8], [h - 20, 8]);
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sxx = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0), sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0);
  const fw = sxx ? sxy / sxx : 0, fb = my - fw * mx;
  const W = manual ? mw : fw, B = manual ? mb : fb;
  const mse = pts.reduce((a, p) => a + (W * p[0] + B - p[1]) ** 2, 0) / n;
  const best = pts.reduce((a, p) => a + (fw * p[0] + fb - p[1]) ** 2, 0) / n;
  const drag = useDrag(svg, (x, y, id) => { const i = Number(id); setPts((ps) => ps.map((p, k) => (k === i ? [Math.max(0, Math.min(8, sx.inv(x))), Math.max(0, Math.min(8, sy.inv(y)))] : p))); });
  return (
    <Frame caption={manual ? 'Zoek zelf de lijn met de kleinste fout. De vierkantjes zijn de gekwadrateerde fouten.' : 'Sleep de punten. De lijn minimaliseert de som van de gekwadrateerde verticale afstanden.'}>
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={h} role="img" aria-label="Lineaire regressie">
          <Axes sx={sx} sy={sy} />
          {pts.map((p, i) => {
            const yh = W * p[0] + B;
            const side = Math.abs(sy(yh) - sy(p[1]));
            return <g key={'r' + i}>
              {manual && <rect x={sx(p[0])} y={Math.min(sy(yh), sy(p[1]))} width={side} height={side} fill="color-mix(in srgb, var(--red) 14%, transparent)" stroke="var(--red)" strokeWidth={0.8} />}
              <line x1={sx(p[0])} x2={sx(p[0])} y1={sy(p[1])} y2={sy(yh)} stroke="var(--red)" strokeWidth={1.5} strokeDasharray="3 3" />
            </g>;
          })}
          <path className="f2" style={{ strokeWidth: 3 }} d={fnPath((x) => W * x + B, sx, sy, 2)} />
          {pts.map((p, i) => <g key={i}><circle cx={sx(p[0])} cy={sy(p[1])} r={7} className="handle" /><circle cx={sx(p[0])} cy={sy(p[1])} r={20} className="hit" {...drag(String(i))} /></g>)}
        </svg>
      </div>
      <div className="readout">
        <span className="bl">ŷ = <b>{fmt(W, 3)}·x + {fmt(B, 3)}</b></span>
        <span className="r">MSE = <b>{fmt(mse, 4)}</b></span>
        {manual && <span>beste mogelijk = <b>{fmt(best, 4)}</b></span>}
      </div>
      {manual && <div className="controls"><Slider id="reg-w" label="helling w" value={mw} min={-1} max={2} step={0.01} onChange={setMw} /><Slider id="reg-b" label="intercept b" value={mb} min={-3} max={5} step={0.01} onChange={setMb} /></div>}
      <div className="seg">
        <button aria-pressed={manual} onClick={() => setManual((m) => !m)}>{manual ? 'Toon beste lijn' : 'Zelf proberen'}</button>
        <button onClick={() => setPts((ps) => (ps.length < 14 ? [...ps, [Math.random() * 7 + 0.5, Math.random() * 7 + 0.5]] : ps))}>Punt toevoegen</button>
        <button onClick={() => setPts(pts0)}>Herstel</button>
      </div>
    </Frame>
  );
}

/** Gradiëntafdaling op een verliesfunctie van één parameter. */
export function Descent({ f = '(x^2 - 1)^2 + 0.3x', x0 = 1.9, lr0 = 0.05, x = [-2.2, 2.2], y = [-1, 6] }: { f?: string; x0?: number; lr0?: number; x?: [number, number]; y?: [number, number] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [start, setStart] = useState(x0);
  const [lr, setLr] = useState(lr0);
  const [k, setK] = useState(0);
  const fx = useMemo(() => compile1(f)!, [f]);
  const d = (t: number) => (fx(t + 1e-6) - fx(t - 1e-6)) / 2e-6;
  const h = Math.round(Math.min(360, Math.max(230, w * 0.55)));
  const sx = scale(x, [4, w - 4]), sy = scale(y, [h - 4, 4]);
  const xs = [start];
  for (let i = 0; i < k; i++) { const c = xs[xs.length - 1]; const nx = c - lr * d(c); xs.push(Math.max(-50, Math.min(50, nx))); }
  const cur = xs[xs.length - 1];
  const drag = useDrag(svg, (px) => { setStart(Math.max(x[0], Math.min(x[1], sx.inv(px)))); setK(0); });
  return (
    <Frame caption="Elke stap: x ← x − η·f′(x). Te kleine η is traag, te grote η schiet over of ontspoort. Sleep het startpunt.">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={h} role="img" aria-label="Gradiëntafdaling">
          <Axes sx={sx} sy={sy} />
          <path className="f3" style={{ strokeDasharray: 'none', strokeWidth: 2.4 }} d={fnPath(fx, sx, sy)} />
          <polyline points={xs.filter((v) => v >= x[0] - 1 && v <= x[1] + 1).map((v) => `${sx(v)},${sy(fx(v))}`).join(' ')} fill="none" stroke="var(--red)" strokeWidth={1.6} />
          {xs.map((v, i) => <circle key={i} cx={sx(v)} cy={sy(fx(v))} r={i === xs.length - 1 ? 7 : 3.5} fill={i === xs.length - 1 ? 'var(--red)' : 'var(--ink-2)'} />)}
          <circle cx={sx(start)} cy={sy(fx(start))} r={22} className="hit" {...drag('s')} />
        </svg>
      </div>
      <div className="readout"><span>stap <b>{k}</b></span><span>x = <b>{fmt(cur, 4)}</b></span><span className="r">verlies = <b>{fmt(fx(cur), 4)}</b></span><span>f′(x) = <b>{fmt(d(cur), 4)}</b></span></div>
      <div className="controls"><Slider id="gd-lr" label="leersnelheid η" value={lr} min={0.005} max={0.5} step={0.005} onChange={(v) => { setLr(v); }} /></div>
      <div className="seg">
        <button onClick={() => setK((v) => v + 1)}>1 stap</button>
        <button onClick={() => setK((v) => v + 10)}>10 stappen</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}

const DATA: { p: P; c: 0 | 1 }[] = [
  [-2.2, -1.2], [-1.6, -2.1], [-0.8, -1.5], [-2.4, 0.3], [-1.2, -0.4], [-0.3, -2.4], [-1.9, 1.3], [0.2, -1.1], [-0.9, 0.5], [0.8, -2.0],
].map((p): { p: P; c: 0 | 1 } => ({ p: p as P, c: 0 })).concat([
  [1.4, 1.1], [2.1, 0.4], [0.6, 1.9], [1.8, 2.2], [0.9, 0.6], [2.4, 1.6], [0.1, 2.3], [1.2, -0.3], [2.6, -0.6], [-0.4, 1.7],
].map((p): { p: P; c: 0 | 1 } => ({ p: p as P, c: 1 })));

/** Eén neuron: gewogen som + sigmoïde = een rechte beslisgrens. */
export function Neuron({ w10 = 0.4, w20 = -0.6, b0 = 0.2 }: { w10?: number; w20?: number; b0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [w1, setW1] = useState(w10);
  const [w2, setW2] = useState(w20);
  const [b, setB] = useState(b0);
  const h = Math.round(Math.min(380, Math.max(240, w * 0.62)));
  const span = 3, aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]), sy = scale([-span, span], [h, 0]);
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const out = (p: P) => sig(w1 * p[0] + w2 * p[1] + b);
  const correct = DATA.filter((d) => (out(d.p) > 0.5 ? 1 : 0) === d.c).length;
  const loss = -DATA.reduce((a, d) => { const o = Math.min(1 - 1e-9, Math.max(1e-9, out(d.p))); return a + (d.c ? Math.log(o) : Math.log(1 - o)); }, 0) / DATA.length;
  const cells = [];
  const N = 22;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x0 = sx.d[0] + ((sx.d[1] - sx.d[0]) * i) / N, y0 = sy.d[0] + ((sy.d[1] - sy.d[0]) * j) / N;
    const o = out([x0 + (sx.d[1] - sx.d[0]) / (2 * N), y0 + (sy.d[1] - sy.d[0]) / (2 * N)]);
    cells.push(<rect key={i + '-' + j} x={sx(x0)} y={sy(y0 + (sy.d[1] - sy.d[0]) / N)} width={w / N + 0.5} height={h / N + 0.5} fill={o > 0.5 ? 'var(--red)' : 'var(--blue)'} opacity={Math.abs(o - 0.5) * 0.5} />);
  }
  // beslisgrens w1 x + w2 y + b = 0
  let line = null;
  if (Math.abs(w2) > 1e-6) { const yAt = (x: number) => -(w1 * x + b) / w2; line = <line x1={sx(sx.d[0])} y1={sy(yAt(sx.d[0]))} x2={sx(sx.d[1])} y2={sy(yAt(sx.d[1]))} stroke="var(--ink)" strokeWidth={2.4} />; }
  else if (Math.abs(w1) > 1e-6) { const xv = -b / w1; line = <line x1={sx(xv)} y1={0} x2={sx(xv)} y2={h} stroke="var(--ink)" strokeWidth={2.4} />; }
  const train = () => {
    let a = w1, c = w2, d = b;
    for (let it = 0; it < 50; it++) {
      let ga = 0, gc = 0, gd = 0;
      for (const s of DATA) { const o = sig(a * s.p[0] + c * s.p[1] + d); const e = o - s.c; ga += e * s.p[0]; gc += e * s.p[1]; gd += e; }
      a -= (0.5 * ga) / DATA.length; c -= (0.5 * gc) / DATA.length; d -= (0.5 * gd) / DATA.length;
    }
    setW1(Math.max(-4, Math.min(4, a))); setW2(Math.max(-4, Math.min(4, c))); setB(Math.max(-4, Math.min(4, d)));
  };
  return (
    <Frame caption="Rood: het neuron zegt 'klasse 1', blauw: 'klasse 0'. De lijn is waar w₁x + w₂y + b = 0.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Neuron als classificator">
          {cells}
          {line}
          {DATA.map((d, i) => <circle key={i} cx={sx(d.p[0])} cy={sy(d.p[1])} r={6.5} fill={d.c ? 'var(--red)' : 'var(--blue)'} stroke="var(--paper)" strokeWidth={2} />)}
        </svg>
      </div>
      <div className="readout"><span>goed geclassificeerd <b>{correct}/{DATA.length}</b></span><span className="r">log-loss <b>{fmt(loss, 3)}</b></span></div>
      <div className="controls">
        <Slider id="nn-w1" label="w₁" value={w1} min={-4} max={4} step={0.05} onChange={setW1} />
        <Slider id="nn-w2" label="w₂" value={w2} min={-4} max={4} step={0.05} onChange={setW2} />
        <Slider id="nn-b" label="b" value={b} min={-4} max={4} step={0.05} onChange={setB} />
      </div>
      <div className="seg"><button onClick={train}>50 stappen gradiëntafdaling</button><button onClick={() => { setW1(w10); setW2(w20); setB(b0); }}>Herstel</button></div>
    </Frame>
  );
}

