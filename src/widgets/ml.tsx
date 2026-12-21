import { useMemo, useRef, useState } from 'react';
import { compile1 } from '../lib/expr';
import { Axes, fmt, fnPath, scale, Seg, Slider, useDrag, useWidth, Frame } from './kit';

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

const nl = (v: number, d = 3) => fmt(v, d).replace('.', ',');

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

// ---------- overfitting ----------

const OF_NOISE = [0.18, -0.22, 0.25, -0.05, 0.3, -0.28, 0.12, 0.2, -0.3, 0.08];
const OF_TNOISE = [-0.1, 0.15, 0.05, -0.2, 0.1, 0.25, -0.15, 0, 0.2, -0.25, 0.12, -0.05, 0.18, -0.12, 0.07, -0.22, 0.14, 0.03, -0.08, 0.1];
const OF_TRAIN: P[] = OF_NOISE.map((e, i) => [i / 9, Math.sin((2 * Math.PI * i) / 9) + e]);
const OF_TEST: P[] = OF_TNOISE.map((e, i) => { const x = 0.025 + 0.05 * i; return [x, Math.sin(2 * Math.PI * x) + e]; });

function polyFit(pts: P[], d: number, lam: number): number[] {
  const n = d + 1;
  const A = Array.from({ length: n }, () => Array<number>(n + 1).fill(0));
  for (const [x, y] of pts) {
    const u = 2 * x - 1;
    const pw = Array.from({ length: n }, (_, k) => u ** k);
    for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += pw[i] * pw[j]; A[i][n] += pw[i] * y; }
  }
  for (let i = 1; i < n; i++) A[i][i] += lam;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k];
    }
  }
  return A.map((row, i) => row[n] / row[i]);
}
const polyEval = (w: number[], x: number) => { const u = 2 * x - 1; return w.reduce((a, c, k) => a + c * u ** k, 0); };
const polyMse = (w: number[], pts: P[]) => pts.reduce((a, [x, y]) => a + (polyEval(w, x) - y) ** 2, 0) / pts.length;

/** Een veelterm door tien meetpunten: kies de graad, bekijk de fout op nieuwe punten, en straf grote gewichten. */
export function Overfit({ test0 = false, ridge = false }: { test0?: boolean; ridge?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [d, setD] = useState(ridge ? 9 : 1);
  const [showTest, setShowTest] = useState(test0);
  const [lam, setLam] = useState(0);
  const fits = useMemo(() => Array.from({ length: 10 }, (_, k) => polyFit(OF_TRAIN, k, lam)), [lam]);
  const errs = fits.map((f) => [polyMse(f, OF_TRAIN), polyMse(f, OF_TEST)]);
  const W = fits[d];
  const h = Math.round(Math.min(300, Math.max(210, w * 0.58)));
  const sx = scale([0, 1], [24, w - 8]), sy = scale([-1.8, 1.8], [h - 20, 8]);
  const eh = 96, ex = scale([0, 9], [34, w - 14]), ey = scale([0, 0.6], [eh - 18, 8]);
  const line = (k: 0 | 1) => errs.map((e, i) => `${i ? 'L' : 'M'}${ex(i).toFixed(1)} ${ey(Math.min(e[k], 0.6)).toFixed(1)}`).join('');
  const maxW = Math.max(...W.map(Math.abs));
  return (
    <Frame caption={showTest ? 'Blauw: de tien punten waarop de veelterm getraind is. Rode ringen: nieuwe punten die hij nooit gezien heeft. Onder: de fout op beide, per graad.' : 'Tien meetpunten met wat ruis. Kies de graad van de veelterm die erdoorheen gaat.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Veelterm van graad ${d} door tien punten`}>
          <Axes sx={sx} sy={sy} labels={false} xStep={0.25} yStep={1} />
          <path className="f2" style={{ strokeWidth: 3 }} d={fnPath((x) => polyEval(W, x), sx, sy, 300)} />
          {showTest && OF_TEST.map(([x, y], i) => <circle key={'t' + i} cx={sx(x)} cy={sy(y)} r={5} fill="none" stroke="var(--red)" strokeWidth={2} />)}
          {OF_TRAIN.map(([x, y], i) => <circle key={i} cx={sx(x)} cy={sy(y)} r={6} fill="var(--blue)" stroke="var(--paper)" strokeWidth={1.5} />)}
        </svg>
        {showTest && (
          <svg className="fig" width={w} height={eh} role="img" aria-label="Fout per graad" style={{ marginTop: 4 }}>
            {[0, 0.2, 0.4, 0.6].map((v) => <g key={v}><line x1={ex(0)} x2={ex(9)} y1={ey(v)} y2={ey(v)} stroke="var(--line)" /><text x={ex(0) - 6} y={ey(v) + 4} textAnchor="end" style={{ fontSize: 10, fill: 'var(--ink-3)' }}>{nl(v, 1)}</text></g>)}
            {errs.map((_, i) => <text key={i} x={ex(i)} y={eh - 4} textAnchor="middle" style={{ fontSize: 10, fontWeight: i === d ? 800 : 500, fill: i === d ? 'var(--ink)' : 'var(--ink-3)' }}>{i}</text>)}
            <line x1={ex(d)} x2={ex(d)} y1={6} y2={eh - 16} stroke="var(--ink-3)" strokeDasharray="3 3" />
            <path d={line(0)} fill="none" stroke="var(--blue)" strokeWidth={2.5} />
            <path d={line(1)} fill="none" stroke="var(--red)" strokeWidth={2.5} />
          </svg>
        )}
      </div>
      <div className="readout">
        <span>graad <b>{d}</b> · {d + 1} getallen</span>
        <span className="bl">trainfout <b>{errs[d][0] < 1e-9 ? '0' : nl(errs[d][0])}</b></span>
        {showTest && <span className="r">testfout <b>{nl(errs[d][1])}</b></span>}
        {ridge && <span>grootste gewicht <b>{nl(maxW, 1)}</b></span>}
      </div>
      <div className="controls">
        <Slider id="of-d" label="graad" value={d} min={0} max={9} step={1} onChange={setD} show={String(d)} />
      </div>
      {ridge && <Seg options={[0, 0.001, 0.01, 0.1, 1].map((v) => ({ v, label: `λ = ${String(v).replace('.', ',')}` }))} value={lam} onChange={setLam} />}
      {!test0 && <div className="seg"><button aria-pressed={showTest} onClick={() => setShowTest((s) => !s)}>{showTest ? 'Verberg testpunten' : 'Toon nieuwe punten'}</button></div>}
    </Frame>
  );
}

// ---------- convolutie ----------

const CV_IMG = [
  '..........',
  '..#...#...',
  '..#...#...',
  '..#...#...',
  '..#####...',
  '......#...',
  '......#...',
  '......#...',
  '......#...',
  '..........',
].map((r) => Array.from(r, (c) => (c === '#' ? 1 : 0)));
const CV_KERNELS: Record<string, { label: string; k: number[][] }> = {
  vert: { label: 'Verticale rand', k: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]] },
  hor: { label: 'Horizontale rand', k: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]] },
  blur: { label: 'Vervagen', k: [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]] },
  scherp: { label: 'Verscherpen', k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] },
};
const kfmt = (v: number) => (Math.abs(v - 1 / 9) < 1e-9 ? '⅑' : String(v).replace('-', '−'));

/** Een filter van 3 bij 3 schuift over een plaatje van 10 bij 10; elke uitvoercel is een som van negen producten. */
export function Convolution({ kernel0 = 'vert' }: { kernel0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [kn, setKn] = useState(kernel0 in CV_KERNELS ? kernel0 : 'vert');
  const [pos, setPos] = useState(8);
  const [pool, setPool] = useState(false);
  const K = CV_KERNELS[kn].k;
  const out = useMemo(() => Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => {
    let s = 0;
    for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) s += CV_IMG[i + a][j + b] * K[a][b];
    return Math.round(s * 1000) / 1000;
  })), [K]);
  const pooled = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => Math.max(out[2 * i][2 * j], out[2 * i][2 * j + 1], out[2 * i + 1][2 * j], out[2 * i + 1][2 * j + 1])));
  const maxAbs = Math.max(1e-9, ...out.flat().map(Math.abs));
  const pi = Math.floor(pos / 8), pj = pos % 8;
  const s = Math.min(26, (w - 22) / 18);
  const ox = 4 + 10 * s + 14;
  const col = (v: number) => (v === 0 ? 'var(--paper)' : `color-mix(in srgb, ${v > 0 ? 'var(--red)' : 'var(--blue)'} ${Math.round(15 + 85 * Math.min(1, Math.abs(v) / maxAbs))}%, var(--paper))`);
  const terms: string[] = [];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (CV_IMG[pi + a][pj + b] && K[a][b] !== 0) terms.push(kfmt(K[a][b]));
  const grid = pool ? pooled : out;
  const gs = pool ? 2 * s : s;
  return (
    <Frame caption={pool ? 'Max-pooling: van elk blok van 2 bij 2 blijft alleen de grootste waarde over. De kaart wordt vier keer zo klein, de sterkste signalen blijven.' : 'Links het plaatje: elk gekleurd vakje is een 1, elk leeg vakje een 0. Rechts de uitkomst van het filter. Rood: positief, blauw: negatief. Tik op een uitvoercel of gebruik de schuif.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={10 * s + 8} role="img" aria-label="Convolutie van een plaatje met een filter">
          {CV_IMG.map((row, i) => row.map((v, j) => <rect key={`${i}-${j}`} x={4 + j * s} y={4 + i * s} width={s - 1} height={s - 1} fill={v ? 'var(--ink)' : 'var(--paper-3)'} />))}
          {!pool && <rect x={4 + pj * s - 1.5} y={4 + pi * s - 1.5} width={3 * s + 2} height={3 * s + 2} fill="none" stroke="var(--red)" strokeWidth={3} />}
          {grid.map((row, i) => row.map((v, j) => (
            <rect key={`o${i}-${j}`} x={ox + j * gs} y={4 + s + i * gs} width={gs - 1} height={gs - 1} fill={col(v)} stroke={!pool && i === pi && j === pj ? 'var(--ink)' : pool && i === Math.floor(pi / 2) && j === Math.floor(pj / 2) ? 'var(--ink)' : 'none'} strokeWidth={2} style={{ cursor: pool ? undefined : 'pointer' }} onClick={pool ? undefined : () => setPos(i * 8 + j)} />
          )))}
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '4px 4px 0', flexWrap: 'wrap' }}>
        <div aria-label="Filter" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 34px)', gap: 3 }}>
          {K.flat().map((v, i) => <div key={i} style={{ height: 30, display: 'grid', placeItems: 'center', borderRadius: 6, background: 'var(--paper-3)', font: '700 14px var(--mono)', color: v > 0 ? 'var(--red)' : v < 0 ? 'var(--blue)' : 'var(--ink-3)' }}>{kfmt(v)}</div>)}
        </div>
        <div className="readout" style={{ flex: 1, minWidth: 150, display: 'grid', gap: 4 }} aria-live="polite">
          {pool
            ? <span>na pooling: <b>4 × 4</b> in plaats van 8 × 8</span>
            : <><span>venster rij {pi + 1}, kolom {pj + 1}</span><span>{terms.length ? terms.join(' + ').replace(/\+ −/g, '− ') : 'alleen nullen'} = <b className="r">{nl(out[pi][pj], 2)}</b></span></>}
        </div>
      </div>
      {!pool && <div className="controls"><Slider id="cv-pos" label="venster" value={pos} min={0} max={63} step={1} onChange={setPos} show={`${pi + 1}, ${pj + 1}`} /></div>}
      <Seg options={Object.entries(CV_KERNELS).map(([v, o]) => ({ v, label: o.label }))} value={kn} onChange={setKn} />
      <div className="seg"><button aria-pressed={pool} onClick={() => setPool((p) => !p)}>{pool ? 'Terug naar de kaart' : 'Max-pooling'}</button></div>
    </Frame>
  );
}

// ---------- k-means ----------

const KM_COLORS = ['var(--red)', 'var(--blue)', 'var(--ok)', 'var(--warn)', 'var(--ink)'];
const KM_PTS: P[] = (() => {
  const r = rng(7);
  const out: P[] = [];
  for (const [cx, cy] of [[1.6, 1.6], [1.8, 6.3], [6.4, 4]]) for (let i = 0; i < 12; i++) out.push([Math.min(7.8, Math.max(0.2, cx + 0.55 * gauss(r))), Math.min(7.8, Math.max(0.2, cy + 0.55 * gauss(r)))]);
  return out;
})();
// Startvolgorde: de tweede start (zaad 11) blijft bij k = 3 steken in een slechte indeling.
const KM_SEEDS = [1, 11, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
type KmState = { centers: P[]; assign: number[] | null; phase: 'toewijzen' | 'verplaatsen'; rounds: number; done: boolean };
function kmInit(k: number, seed: number): KmState {
  const r = rng(KM_SEEDS[seed % KM_SEEDS.length] * 101 + k);
  const idx: number[] = [];
  while (idx.length < k) { const i = Math.floor(r() * KM_PTS.length); if (!idx.includes(i)) idx.push(i); }
  return { centers: idx.map((i) => [...KM_PTS[i]] as P), assign: null, phase: 'toewijzen', rounds: 0, done: false };
}
function kmStep(s: KmState): KmState {
  if (s.done) return s;
  if (s.phase === 'toewijzen') {
    const assign = KM_PTS.map(([x, y]) => { let best = 0; s.centers.forEach(([cx, cy], c) => { if ((x - cx) ** 2 + (y - cy) ** 2 < (x - s.centers[best][0]) ** 2 + (y - s.centers[best][1]) ** 2) best = c; }); return best; });
    const same = !!s.assign && assign.every((a, i) => a === s.assign![i]);
    return { ...s, assign, phase: 'verplaatsen', done: same, rounds: s.rounds + (same ? 0 : 1) };
  }
  const centers = s.centers.map((c, k) => {
    const mine = KM_PTS.filter((_, i) => s.assign![i] === k);
    return mine.length ? [mine.reduce((a, p) => a + p[0], 0) / mine.length, mine.reduce((a, p) => a + p[1], 0) / mine.length] as P : c;
  });
  return { ...s, centers, phase: 'toewijzen' };
}

/** k-means: punten toewijzen aan het dichtstbijzijnde centrum, centra naar het midden van hun punten, en herhalen. */
export function KMeans({ k0 = 3 }: { k0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(k0);
  const [seed, setSeed] = useState(0);
  const [st, setSt] = useState(() => kmInit(k0, 0));
  const h = Math.round(Math.min(320, Math.max(230, w * 0.7)));
  const sx = scale([0, 8], [8, w - 8]), sy = scale([0, 8], [h - 8, 8]);
  const inertia = st.assign ? KM_PTS.reduce((a, [x, y], i) => a + (x - st.centers[st.assign![i]][0]) ** 2 + (y - st.centers[st.assign![i]][1]) ** 2, 0) : null;
  const restart = (kk: number, sd: number) => { setK(kk); setSeed(sd); setSt(kmInit(kk, sd)); };
  const run = () => { let s = st; for (let i = 0; i < 100 && !s.done; i++) s = kmStep(s); setSt(s); };
  return (
    <Frame caption="Zesendertig punten zonder label. De grote ruiten zijn de centra. Elke stap wijst eerst de punten toe aan het dichtstbijzijnde centrum en verplaatst daarna elk centrum naar het gemiddelde van zijn punten.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`k-means met ${k} clusters`}>
          <rect x={4} y={4} width={w - 8} height={h - 8} rx={8} fill="var(--paper-2)" />
          {st.assign && KM_PTS.map(([x, y], i) => <line key={'l' + i} x1={sx(x)} y1={sy(y)} x2={sx(st.centers[st.assign![i]][0])} y2={sy(st.centers[st.assign![i]][1])} stroke={KM_COLORS[st.assign![i]]} strokeWidth={1} opacity={0.35} />)}
          {KM_PTS.map(([x, y], i) => <circle key={i} cx={sx(x)} cy={sy(y)} r={5.5} fill={st.assign ? KM_COLORS[st.assign[i]] : 'var(--ink-3)'} stroke="var(--paper)" strokeWidth={1.2} />)}
          {st.centers.map(([x, y], c) => <rect key={'c' + c} x={sx(x) - 9} y={sy(y) - 9} width={18} height={18} transform={`rotate(45 ${sx(x)} ${sy(y)})`} fill={KM_COLORS[c]} stroke="var(--paper)" strokeWidth={2.5} />)}
        </svg>
      </div>
      <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
        <span>{st.done ? `Klaar: na ${st.rounds} ronde${st.rounds === 1 ? '' : 's'} verandert er niets meer.` : st.assign ? (st.phase === 'verplaatsen' ? 'Punten zijn toegewezen. Volgende stap: centra verplaatsen.' : 'Centra zijn verplaatst. Volgende stap: opnieuw toewijzen.') : 'Begin: de centra staan op willekeurige punten.'}</span>
        <span>som van gekwadrateerde afstanden: <b className="r">{inertia === null ? '—' : nl(inertia, 1)}</b></span>
      </div>
      <div className="seg">
        <button onClick={() => setSt(kmStep(st))} disabled={st.done}>{st.phase === 'toewijzen' ? 'Toewijzen' : 'Centra verplaatsen'}</button>
        <button onClick={run} disabled={st.done}>Tot het stopt</button>
        <button onClick={() => restart(k, seed + 1)}>Nieuwe start</button>
      </div>
      <Seg options={[2, 3, 4, 5].map((v) => ({ v, label: `k = ${v}` }))} value={k} onChange={(v) => restart(v, seed)} />
    </Frame>
  );
}

// ---------- PCA ----------

const PCA_PTS: P[] = (() => {
  const r = rng(3);
  const th = (32 * Math.PI) / 180;
  return Array.from({ length: 40 }, () => {
    const t = 1.5 * gauss(r), s = 0.55 * gauss(r);
    return [4 + t * Math.cos(th) - s * Math.sin(th), 4 + t * Math.sin(th) + s * Math.cos(th)] as P;
  });
})();

/** Projecteer een puntenwolk op een lijn: in welke richting blijft de meeste spreiding over? */
export function Pca() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [deg, setDeg] = useState(120);
  const n = PCA_PTS.length;
  const mx = PCA_PTS.reduce((a, p) => a + p[0], 0) / n, my = PCA_PTS.reduce((a, p) => a + p[1], 0) / n;
  const cxx = PCA_PTS.reduce((a, p) => a + (p[0] - mx) ** 2, 0) / n, cyy = PCA_PTS.reduce((a, p) => a + (p[1] - my) ** 2, 0) / n, cxy = PCA_PTS.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / n;
  const best = Math.round((((0.5 * Math.atan2(2 * cxy, cxx - cyy) * 180) / Math.PI) + 180) % 180);
  const th = (deg * Math.PI) / 180, ux = Math.cos(th), uy = Math.sin(th);
  const proj = PCA_PTS.map(([x, y]) => (x - mx) * ux + (y - my) * uy);
  const along = proj.reduce((a, t) => a + t * t, 0) / n;
  const total = cxx + cyy;
  const size = Math.min(w, 420);
  const sx = scale([-0.6, 8.6], [8, size - 8]), sy = scale([-0.6, 8.6], [size - 8, 8]);
  return (
    <Frame caption="Veertig punten met twee kenmerken. Elk punt wordt loodrecht op de lijn geprojecteerd (rode stipjes). Draai de lijn: hoe groter de spreiding van de stipjes, hoe meer van de verschillen tussen de punten bewaard blijft.">
      <div ref={ref}>
        <svg className="fig" width={w} height={size} viewBox={`${(size - w) / 2} 0 ${w} ${size}`} role="img" aria-label="Projectie van punten op een lijn">
          <rect x={4} y={4} width={size - 8} height={size - 8} rx={8} fill="var(--paper-2)" />
          <line x1={sx(mx - 6 * ux)} y1={sy(my - 6 * uy)} x2={sx(mx + 6 * ux)} y2={sy(my + 6 * uy)} stroke="var(--ink)" strokeWidth={2} />
          {PCA_PTS.map(([x, y], i) => {
            const fx = mx + proj[i] * ux, fy = my + proj[i] * uy;
            return <g key={i}>
              <line x1={sx(x)} y1={sy(y)} x2={sx(fx)} y2={sy(fy)} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 3" />
              <circle cx={sx(x)} cy={sy(y)} r={4.5} fill="var(--blue)" />
              <circle cx={sx(fx)} cy={sy(fy)} r={3} fill="var(--red)" />
            </g>;
          })}
        </svg>
      </div>
      <div className="readout">
        <span className="r">spreiding langs de lijn <b>{nl(along, 2)}</b></span>
        <span>totaal <b>{nl(total, 2)}</b></span>
        <span>bewaard <b>{Math.round((100 * along) / total)} %</b></span>
      </div>
      <div className="controls"><Slider id="pca-deg" label="richting" value={deg} min={0} max={179} step={1} onChange={setDeg} show={`${deg}°`} /></div>
      <div className="seg"><button onClick={() => setDeg(best)}>Beste richting</button></div>
    </Frame>
  );
}
