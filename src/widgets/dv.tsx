import { useMemo, useRef, useState } from 'react';
import { Axes, Frame, Seg, Slider, reduceMotion, scale, useDrag, useInterval, useWidth, type Scale } from './kit';

// Figuren voor de cursus Differentiaalvergelijkingen.

const nl = (v: number, d = 1) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
type P2 = [number, number];

/** Eén Runge-Kutta-stap voor een stelsel. */
function rk4(f: (s: number[]) => number[], s: number[], h: number): number[] {
  const add = (a: number[], b: number[], k: number) => a.map((v, i) => v + k * b[i]);
  const a = f(s), b = f(add(s, a, h / 2)), c = f(add(s, b, h / 2)), d = f(add(s, c, h));
  return s.map((v, i) => v + (h / 6) * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
}
const line = (pts: P2[], sx: Scale, sy: Scale) => pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join('');

// ---------- richtingsveld ----------

const FIELDS = {
  koffie: { label: 'Koffie', tex: "y' = 0,6 · (2 − y)", f: (_: number, y: number) => 0.6 * (2 - y) },
  groei: { label: 'Groei', tex: "y' = 0,4 · y", f: (_: number, y: number) => 0.4 * y },
  grens: { label: 'Groei met een grens', tex: "y' = 0,3 · y · (4 − y)", f: (_: number, y: number) => 0.3 * y * (4 - y) },
  golf: { label: 'Alleen de tijd telt', tex: "y' = cos t", f: (t: number) => Math.cos(t) },
  samen: { label: 'Allebei', tex: "y' = t − y", f: (t: number, y: number) => t - y },
};
type FieldKey = keyof typeof FIELDS;

/** Streepjes die op elke plek de helling aangeven, met één oplossing door de stip. */
export function SlopeField({ f0 = 'koffie' }: { f0?: FieldKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [k, setK] = useState<FieldKey>(f0);
  const [p, setP] = useState<P2>([1, 4.5]);
  const { f, tex } = FIELDS[k], X = 8, Y = 6, W = Math.min(w, 420), H = Math.round(W * 0.76);
  const sx = scale([0, X], [24, W - 8]), sy = scale([0, Y], [H - 22, 8]);
  const drag = useDrag(svg, (x, y) => setP([clamp(sx.inv(x), 0, X), clamp(sy.inv(y), 0, Y)]));
  const dashes = useMemo(() => {
    let d = '';
    for (let i = 0; i <= 16; i++) for (let j = 0; j <= 12; j++) {
      const t = 0.25 + (i * 7.5) / 16, y = (j * Y) / 12, dx = sx(1) - sx(0), dy = (sy(1) - sy(0)) * f(t, y), n = 7 / Math.hypot(dx, dy);
      d += `M${(sx(t) - dx * n).toFixed(1)} ${(sy(y) - dy * n).toFixed(1)}L${(sx(t) + dx * n).toFixed(1)} ${(sy(y) + dy * n).toFixed(1)}`;
    }
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k, W]);
  const curve = useMemo(() => {
    const go = (dir: 1 | -1) => { const out: P2[] = []; let s = [p[0], p[1]]; for (let i = 0; i < 900; i++) { s = rk4(([t, y]) => [1, f(t, y)], s, 0.02 * dir); if (s[0] < 0 || s[0] > X || s[1] < -0.05 || s[1] > Y + 0.05) break; out.push([s[0], s[1]]); } return out; };
    return [...go(-1).reverse(), p, ...go(1)];
  }, [f, p]);
  return (
    <Frame caption="Elk streepje geeft de helling op die plek. Een oplossing is een kromme die overal met de streepjes meeloopt. Sleep de rode stip naar een ander begin.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={H} role="img" aria-label={`Richtingsveld van ${tex}`}>
          <Axes sx={sx} sy={sy} grid={false} xStep={2} yStep={1} />
          <path d={dashes} stroke="var(--ink-3)" strokeWidth={1.8} strokeLinecap="round" fill="none" />
          <path d={line(curve, sx, sy)} fill="none" stroke="var(--red)" strokeWidth={3.5} />
          <circle cx={sx(p[0])} cy={sy(p[1])} r={9} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout"><span><b className="bl">{tex}</b></span><span>t = <b>{nl(p[0])}</b></span><span>y = <b>{nl(p[1])}</b></span><span>helling <b className="r">{nl(f(p[0], p[1]))}</b></span></div>
      <Seg options={(Object.keys(FIELDS) as FieldKey[]).map((v) => ({ v, label: FIELDS[v].label }))} value={k} onChange={setK} />
    </Frame>
  );
}

// ---------- groei en verval ----------

/** Exponentiële groei of verval, afkoelende koffie en groei met een grens. */
export function GrowthDecay({ mode0 = 'macht' }: { mode0?: 'macht' | 'koffie' | 'grens' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [k, setK] = useState(mode0 === 'macht' ? 0.3 : 0.4);
  const [y0, setY0] = useState(mode0 === 'koffie' ? 80 : mode0 === 'grens' ? 10 : 100);
  const M = mode === 'macht' ? 420 : 105, T = 12, W = Math.min(w, 460), H = 230;
  const sx = scale([0, T], [36, W - 8]), sy = scale([0, M], [H - 22, 10]);
  const f = (t: number) => (mode === 'macht' ? y0 * Math.exp(k * t) : mode === 'koffie' ? 20 + (y0 - 20) * Math.exp(-k * t) : 100 / (1 + (100 / y0 - 1) * Math.exp(-k * t)));
  const pts: P2[] = []; for (let i = 0; i <= 240; i++) { const t = (T * i) / 240, v = f(t); if (v <= M) pts.push([t, v]); }
  const T2 = Math.abs(k) > 0.01 ? Math.log(2) / Math.abs(k) : Infinity, marks: number[] = [];
  if (mode === 'macht') for (let i = 0; i * T2 <= T && i < 9; i++) if (f(i * T2) <= M) marks.push(i * T2);
  const pick = (m: typeof mode) => { setMode(m); setK(m === 'macht' ? 0.3 : 0.4); setY0(m === 'koffie' ? 80 : m === 'grens' ? 10 : 100); };
  return (
    <Frame caption={mode === 'macht' ? 'De stippellijnen staan even ver uit elkaar. Bij elke lijn is de hoeveelheid verdubbeld, of gehalveerd als k negatief is.' : mode === 'koffie' ? 'De kamer is 20 graden. Het verschil met de kamer krimpt steeds met hetzelfde percentage.' : 'Er is ruimte voor 100. Eerst lijkt het gewone groei, daarna remt de grens steeds harder.'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Verloop in de tijd">
          <Axes sx={sx} sy={sy} xStep={2} yStep={mode === 'macht' ? 100 : 20} />
          {marks.map((t, i) => <line key={i} x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(f(t))} stroke="var(--red)" strokeWidth={2} strokeDasharray="4 4" />)}
          {mode !== 'macht' && <line x1={sx(0)} x2={sx(T)} y1={sy(mode === 'koffie' ? 20 : 100)} y2={sy(mode === 'koffie' ? 20 : 100)} stroke="var(--red)" strokeWidth={2} strokeDasharray="6 4" />}
          <path d={line(pts, sx, sy)} fill="none" stroke="var(--blue)" strokeWidth={3.5} />
          {marks.map((t, i) => <circle key={i} cx={sx(t)} cy={sy(f(t))} r={5} fill="var(--red)" />)}
          {mode === 'grens' && y0 < 50 && (() => { const t = Math.log(100 / y0 - 1) / k; return t <= T ? <circle cx={sx(t)} cy={sy(50)} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} /> : null; })()}
        </svg>
      </div>
      <div className="readout">{mode === 'macht' ? <><span><b className="bl">y' = {nl(k, 2)} · y</b></span><span>{k > 0.01 ? 'verdubbelt' : k < -0.01 ? 'halveert' : 'blijft gelijk'}{Math.abs(k) > 0.01 && <> elke <b className="r">{nl(T2)}</b></>}</span></> : mode === 'koffie' ? <><span><b className="bl">y' = −{nl(k, 2)} · (y − 20)</b></span><span>na 6 minuten <b className="r">{nl(f(6))} graden</b></span></> : <><span><b className="bl">y' = {nl(k, 2)} · y · (1 − y/100)</b></span><span>{y0 < 50 ? 'snelst bij de rode stip, op 50' : 'remt meteen af'}</span></>}</div>
      <div className="controls">
        <Slider id="gr-k" label={mode === 'koffie' ? 'afkoelsnelheid' : 'groeisnelheid k'} value={k} min={mode === 'macht' ? -0.6 : 0.1} max={mode === 'macht' ? 0.6 : 1} step={0.05} onChange={setK} show={nl(k, 2)} />
        <Slider id="gr-y" label="begin" value={y0} min={mode === 'koffie' ? 0 : mode === 'macht' ? 20 : 2} max={mode === 'macht' ? 400 : 100} step={mode === 'macht' ? 20 : 2} onChange={setY0} show={`${y0}`} />
      </div>
      <Seg options={[{ v: 'macht', label: 'Groei en verval' }, { v: 'koffie', label: 'Koffie' }, { v: 'grens', label: 'Met een grens' }]} value={mode} onChange={pick} />
    </Frame>
  );
}

// ---------- Euler ----------

const EUL = {
  groei: { label: "y' = y", f: (y: number) => y, ex: (t: number) => Math.exp(t), Y: [0, 21] as P2, yStep: 5 },
  daling: { label: "y' = −3y", f: (y: number) => -3 * y, ex: (t: number) => Math.exp(-3 * t), Y: [-2.2, 2.2] as P2, yStep: 1 },
};

/** Een oplossing in rechte stapjes benaderen, naast het echte verloop. */
export function EulerSteps({ p0 = 'groei' }: { p0?: 'groei' | 'daling' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(p0);
  const [n, setN] = useState(4);
  const [mid, setMid] = useState<'euler' | 'midden'>('euler');
  const E = EUL[k], T = 3, h = T / n, W = Math.min(w, 460), H = 240, sx = scale([0, T], [32, W - 10]), sy = scale(E.Y, [H - 22, 10]);
  const pts: P2[] = [[0, 1]]; let y = 1;
  for (let i = 1; i <= n; i++) { y += h * (mid === 'euler' ? E.f(y) : E.f(y + (h / 2) * E.f(y))); pts.push([i * h, y]); }
  const real: P2[] = Array.from({ length: 121 }, (_, i) => [(T * i) / 120, E.ex((T * i) / 120)]);
  const safe = pts.map((p) => [p[0], clamp(p[1], E.Y[0] - 40, E.Y[1] + 40)] as P2), err = Math.abs(y - E.ex(T));
  return (
    <Frame caption="Blauw is de echte oplossing. Rood loopt steeds een stukje rechtdoor, met de helling van het punt waar je staat.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${n} stappen`} style={{ overflow: 'hidden' }}>
          <Axes sx={sx} sy={sy} xStep={1} yStep={E.yStep} />
          <path d={line(real, sx, sy)} fill="none" stroke="var(--blue)" strokeWidth={3.5} />
          <path d={line(safe, sx, sy)} fill="none" stroke="var(--red)" strokeWidth={3} strokeLinejoin="round" />
          {n <= 30 && safe.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={4} fill="var(--red)" />)}
        </svg>
      </div>
      <div className="readout"><span>stapgrootte h = <b>{nl(h, 3)}</b></span><span>einde <b className="r">{nl(y, 2)}</b></span><span>echt <b className="bl">{nl(E.ex(T), 2)}</b></span><span>fout <b className="r">{nl(err, 2)}</b></span></div>
      <div className="controls"><Slider id="eul-n" label="aantal stappen" value={n} min={1} max={60} step={1} onChange={setN} show={`${n}`} /></div>
      <Seg options={[{ v: 'euler', label: 'Euler' }, { v: 'midden', label: 'Midden' }]} value={mid} onChange={setMid} />
      <Seg options={[{ v: 'groei', label: EUL.groei.label }, { v: 'daling', label: EUL.daling.label }]} value={k} onChange={setK} />
    </Frame>
  );
}

// ---------- veer ----------

/** Een blok aan een veer, met massa, stijfheid en demping. */
export function Spring({ c0 = 0 }: { c0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [m, setM] = useState(1);
  const [k, setK] = useState(4);
  const [c, setC] = useState(c0);
  const [t, setT] = useState(0);
  const [run, setRun] = useState(!reduceMotion());
  const T = 12, H = 240, W = Math.min(w, 480), left = 78, sx = scale([0, T], [left + 14, W - 8]), sy = scale([-1.15, 1.15], [H - 26, 26]);
  const pts = useMemo(() => { const out: P2[] = [[0, 1]]; let s = [1, 0]; for (let i = 1; i <= 600; i++) { s = rk4(([u, v]) => [v, (-k * u - c * v) / m], s, T / 600); out.push([(i * T) / 600, s[0]]); } return out; }, [m, k, c]);
  useInterval(() => setT((o) => (o + 0.04 > T ? 0 : o + 0.04)), run ? 40 : null);
  const u = pts[Math.min(600, Math.round((t / T) * 600))][1], y = sy(u), crit = 2 * Math.sqrt(k * m), D = c * c - 4 * k * m;
  const per = D < -1e-9 ? (4 * Math.PI * m) / Math.sqrt(-D) : null;
  const top = 8, bot = y - 15, coils = 9, zig = Array.from({ length: coils * 2 + 1 }, (_, i) => `${i ? 'L' : 'M'}${left / 2 + (i === 0 || i === coils * 2 ? 0 : i % 2 ? 11 : -11)} ${(top + ((bot - top) * i) / (coils * 2)).toFixed(1)}`).join('');
  return (
    <Frame caption="Het blok wordt uit de ruststand getild en losgelaten. Rechts zie je zijn hoogte in de tijd.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Blok aan een veer">
          <line x1={10} x2={left - 8} y1={top} y2={top} stroke="var(--ink)" strokeWidth={4} />
          <path d={zig} fill="none" stroke="var(--ink-2)" strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={left / 2 - 13 - m * 3} y={y - 15} width={26 + m * 6} height={30} rx={4} fill="var(--red)" />
          <line x1={4} x2={W - 8} y1={sy(0)} y2={sy(0)} stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="4 4" />
          <path d={line(pts, sx, sy)} fill="none" stroke="var(--blue)" strokeWidth={3} />
          <line x1={left / 2 + 13 + m * 3} x2={sx(t)} y1={y} y2={y} stroke="var(--red)" strokeWidth={1} strokeDasharray="2 4" />
          <circle cx={sx(t)} cy={y} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
        </svg>
      </div>
      <div className="readout"><span>{per ? <>één slag duurt <b className="r">{nl(per, 2)} s</b></> : <b className="r">geen slingering meer</b>}</span><span>{c === 0 ? 'geen demping' : Math.abs(c - crit) < 0.13 ? 'precies genoeg demping' : c < crit ? 'dooft langzaam uit' : 'kruipt traag terug'}</span></div>
      <div className="controls">
        <Slider id="veer-m" label="massa" value={m} min={0.5} max={4} step={0.5} onChange={setM} show={`${nl(m)} kg`} />
        <Slider id="veer-k" label="stijfheid" value={k} min={1} max={16} step={1} onChange={setK} show={`${k}`} />
        <Slider id="veer-c" label="demping" value={c} min={0} max={10} step={0.25} onChange={setC} show={nl(c, 2)} />
      </div>
      <div className="seg"><button aria-pressed={run} onClick={() => setRun((r) => !r)}>{run ? 'Zet stil' : 'Laat bewegen'}</button><button onClick={() => setT(0)}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- roofdier en prooi ----------

const LV = ([k, v]: number[]) => [k * (1 - 0.5 * v), v * (0.25 * k - 0.5)];

/** Konijnen en vossen: een rondje in het fasevlak, twee golven in de tijd. */
export function PredatorPrey() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [p, setP] = useState<P2>([4, 1]);
  const [t, setT] = useState(0);
  const [run, setRun] = useState(!reduceMotion());
  const T = 26, N = 1300, W = Math.min(w, 340), S = Math.min(W, 270), off = (W - S) / 2, gh = 100;
  const sx = scale([0, 8], [off + 22, off + S - 6]), sy = scale([0, 6], [S * 0.86 - 20, 8]), top = S * 0.86 + 14;
  const gx = scale([0, T], [22, W - 6]), gy = scale([0, 8], [top + gh, top]);
  const drag = useDrag(svg, (x, y) => { setT(0); setP([clamp(sx.inv(x), 0.3, 7), clamp(sy.inv(y), 0.3, 5)]); });
  const pts = useMemo(() => { const out = [[...p]]; for (let i = 0; i < N; i++) out.push(rk4(LV, out[i], T / N)); return out; }, [p]);
  useInterval(() => setT((o) => (o + 0.06 > T ? 0 : o + 0.06)), run ? 40 : null);
  const now = pts[Math.min(N, Math.round((t / T) * N))];
  return (
    <Frame caption="Boven: naar rechts het aantal konijnen, omhoog het aantal vossen (in honderden). Onder: allebei in de tijd. Sleep de rode ring naar een ander begin.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={top + gh + 20} role="img" aria-label="Konijnen en vossen">
          <Axes sx={sx} sy={sy} xStep={2} yStep={2} />
          <text x={off + S - 8} y={sy(0) - 6} fontSize={12} textAnchor="end" style={{ fill: 'var(--blue)' }}>konijnen →</text>
          <text x={off + 28} y={18} fontSize={12} style={{ fill: 'var(--red)' }}>↑ vossen</text>
          <path d={line(pts.map((q) => [q[0], q[1]] as P2), sx, sy)} fill="none" stroke="var(--ink-2)" strokeWidth={2.5} />
          <circle cx={sx(2)} cy={sy(2)} r={5} fill="var(--ok)" />
          <circle cx={sx(now[0])} cy={sy(now[1])} r={7} fill="var(--ink)" stroke="var(--paper)" strokeWidth={2} />
          <circle cx={sx(p[0])} cy={sy(p[1])} r={9} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
          <Axes sx={gx} sy={gy} xStep={5} yStep={4} />
          <path d={line(pts.map((q, i) => [(i * T) / N, q[0]] as P2), gx, gy)} fill="none" stroke="var(--blue)" strokeWidth={3} />
          <path d={line(pts.map((q, i) => [(i * T) / N, q[1]] as P2), gx, gy)} fill="none" stroke="var(--red)" strokeWidth={3} strokeDasharray="7 3" />
          <line x1={gx(t)} x2={gx(t)} y1={top} y2={top + gh} stroke="var(--ink)" strokeWidth={1.5} />
        </svg>
      </div>
      <div className="readout"><span>konijnen <b className="bl">{Math.round(now[0] * 100)}</b></span><span>vossen <b className="r">{Math.round(now[1] * 100)}</b></span></div>
      <div className="seg"><button aria-pressed={run} onClick={() => setRun((r) => !r)}>{run ? 'Zet stil' : 'Laat lopen'}</button><button onClick={() => { setP([2, 2]); setT(0); }}>Begin in het evenwicht</button><button onClick={() => { setP([4, 1]); setT(0); }}>Terug</button></div>
    </Frame>
  );
}

// ---------- lineaire stelsels ----------

const SYS = {
  put: { label: 'Put', A: [-1.5, 0.5, 0.5, -1.5], ev: '−1 en −2', vec: [[1, 1], [1, -1]] as P2[], say: 'alles stroomt naar het midden' },
  bron: { label: 'Bron', A: [1, 0.5, 0.5, 1], ev: '1,5 en 0,5', vec: [[1, 1], [1, -1]] as P2[], say: 'alles stroomt weg' },
  zadel: { label: 'Zadel', A: [0, 1, 1, 0], ev: '1 en −1', vec: [[1, 1], [1, -1]] as P2[], say: 'langs de ene lijn erheen, langs de andere weg' },
  spiraal: { label: 'Spiraal', A: [-0.3, -1.5, 1.5, -0.3], ev: '−0,3 ± 1,5i', vec: [] as P2[], say: 'draait naar binnen' },
  kring: { label: 'Kring', A: [0, -1, 1, 0], ev: '± i', vec: [] as P2[], say: 'draait eeuwig rond' },
};
type SysKey = keyof typeof SYS;

/** Faseplaatje van een lineair stelsel, met de eigenrichtingen. */
export function PhasePortrait({ s0 = 'put' }: { s0?: SysKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [k, setK] = useState<SysKey>(s0);
  const [p, setP] = useState<P2>([2.2, 0.9]);
  const { A, ev, vec, say } = SYS[k], S = Math.min(w, 310), R = 3, sx = scale([-R, R], [6, S - 6]), sy = scale([-R, R], [S - 6, 6]);
  const f = ([x, y]: number[]) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y];
  const drag = useDrag(svg, (x, y) => setP([clamp(sx.inv(x), -2.9, 2.9), clamp(sy.inv(y), -2.9, 2.9)]));
  const arrows: string[] = [];
  for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) { const x = -2.75 + i * 0.55, y = -2.75 + j * 0.55, [u, v] = f([x, y]), n = Math.hypot(u, v); if (n < 0.05) continue; const a = u / n, b = -v / n, X = sx(x), Y = sy(y); arrows.push(`M${(X - a * 7).toFixed(1)} ${(Y - b * 7).toFixed(1)}L${(X + a * 7).toFixed(1)} ${(Y + b * 7).toFixed(1)}M${(X + a * 7 - a * 5 - b * 3.5).toFixed(1)} ${(Y + b * 7 - b * 5 + a * 3.5).toFixed(1)}L${(X + a * 7).toFixed(1)} ${(Y + b * 7).toFixed(1)}L${(X + a * 7 - a * 5 + b * 3.5).toFixed(1)} ${(Y + b * 7 - b * 5 - a * 3.5).toFixed(1)}`); }
  const path: P2[] = [p]; let s: number[] = p; for (let i = 0; i < 900; i++) { s = rk4(f, s, 0.02); if (Math.abs(s[0]) > R || Math.abs(s[1]) > R) break; path.push([s[0], s[1]]); }
  return (
    <Frame caption="Elke pijl zegt waar het stelsel vanaf die plek heen gaat. De blauwe lijnen zijn de eigenrichtingen: daar loop je recht. Sleep de rode ring.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={S} height={S} role="img" aria-label={`Faseplaatje: ${SYS[k].label}`}>
          <rect x={6} y={6} width={S - 12} height={S - 12} fill="var(--paper-2)" />
          {vec.map(([a, b], i) => <line key={i} x1={sx(-R * a)} y1={sy(-R * b)} x2={sx(R * a)} y2={sy(R * b)} stroke="var(--blue)" strokeWidth={2.5} />)}
          <path d={arrows.join('')} stroke="var(--ink-3)" strokeWidth={1.6} fill="none" />
          <path d={line(path, sx, sy)} stroke="var(--red)" strokeWidth={3.5} fill="none" />
          <circle cx={sx(0)} cy={sy(0)} r={5} fill="var(--ink)" />
          <circle cx={sx(p[0])} cy={sy(p[1])} r={9} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout"><span>eigenwaarden <b className="bl">{ev}</b></span><span>{say}</span></div>
      <Seg options={(Object.keys(SYS) as SysKey[]).map((v) => ({ v, label: SYS[v].label }))} value={k} onChange={setK} />
    </Frame>
  );
}

// ---------- logistische afbeelding ----------

/** x wordt r·x·(1 − x): van rust via verdubbeling naar chaos. */
export function LogisticMap({ view0 = 'tijd', r0 = 2.8 }: { view0?: 'tijd' | 'boom'; r0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [view, setView] = useState(view0);
  const [r, setR] = useState(r0);
  const [twin, setTwin] = useState(false);
  const W = Math.min(w, 460), H = 240, N = 50, sx = view === 'tijd' ? scale([0, N], [30, W - 8]) : scale([2.5, 4], [30, W - 8]), sy = scale([0, 1], [H - 22, 10]);
  const run = (x: number) => { const out: P2[] = [[0, x]]; for (let i = 1; i <= N; i++) { x = r * x * (1 - x); out.push([i, x]); } return out; };
  const a = run(0.2), b = run(0.201);
  const settle = (q: number, skip: number, n: number) => { let x = 0.2; for (let i = 0; i < skip; i++) x = q * x * (1 - x); const s = new Set<string>(); for (let i = 0; i < n; i++) { x = q * x * (1 - x); s.add(x.toFixed(3)); } return s.size; };
  const kinds = settle(r, 3000, 64);
  const tree = useMemo(() => {
    if (view !== 'boom') return ''; let d = '';
    for (let px = 30; px <= W - 8; px++) { const q = sx.inv(px); let x = 0.2; for (let i = 0; i < 300; i++) x = q * x * (1 - x); const seen = new Set<number>(); for (let i = 0; i < 90; i++) { x = q * x * (1 - x); const y = Math.round(sy(x) * 1.5) / 1.5; if (!seen.has(y)) { seen.add(y); d += `M${px} ${y.toFixed(1)}h1`; } } }
    return d;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, W]);
  return (
    <Frame caption={view === 'tijd' ? 'Elk jaar wordt x vervangen door r · x · (1 − x). Schuif r omhoog en kijk wat er met het patroon gebeurt.' : 'Voor elke r alle waarden waar x op den duur tussen springt. Eén lijn is rust, vertakkingen zijn verdubbelingen, een wolk is chaos.'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Logistische afbeelding">
          <Axes sx={sx} sy={sy} xStep={view === 'tijd' ? 10 : 0.5} yStep={0.5} />
          {view === 'tijd' ? <>
            {twin && <path d={line(b, sx, sy)} fill="none" stroke="var(--red)" strokeWidth={2.5} strokeDasharray="5 3" />}
            <path d={line(a, sx, sy)} fill="none" stroke="var(--blue)" strokeWidth={2.5} strokeLinejoin="round" />
            {!twin && a.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={3} fill="var(--blue)" />)}
          </> : <><path d={tree} stroke="var(--blue)" strokeWidth={1} fill="none" /><line x1={sx(r)} x2={sx(r)} y1={sy(0)} y2={sy(1)} stroke="var(--red)" strokeWidth={2} /></>}
        </svg>
      </div>
      <div className="readout"><span>r = <b>{nl(r, 2)}</b></span><span>{kinds === 1 ? 'komt tot rust op één waarde' : kinds <= 16 ? <>springt tussen <b className="r">{kinds}</b> waarden</> : <b className="r">geen patroon: chaos</b>}</span></div>
      <div className="controls"><Slider id="log-r" label="groei r" value={r} min={2.5} max={4} step={0.01} onChange={setR} show={nl(r, 2)} /></div>
      <Seg options={[{ v: 'tijd', label: 'Jaar na jaar' }, { v: 'boom', label: 'Alle r tegelijk' }]} value={view} onChange={setView} />
      {view === 'tijd' && <div className="seg"><button aria-pressed={twin} onClick={() => setTwin((v) => !v)}>Tweede start: 0,201 in plaats van 0,200</button></div>}
    </Frame>
  );
}

// ---------- Lorenz ----------

const lorenz = ([x, y, z]: number[]) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
type Lor = { a: number[][]; b: number[][]; t: number };
const lorStart = (e: number): Lor => ({ a: [[1, 1, 20]], b: [[1 + e, 1, 20]], t: 0 });
const lorStep = (s: Lor, n: number): Lor => { const a = s.a.slice(), b = s.b.slice(); for (let i = 0; i < n; i++) { a.push(rk4(lorenz, a[a.length - 1], 0.01)); b.push(rk4(lorenz, b[b.length - 1], 0.01)); } return { a: a.slice(-1600), b: b.slice(-1600), t: s.t + n * 0.01 }; };

/** Twee bijna gelijke startpunten op de vlinder van Lorenz. */
export function Lorenz() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [eps, setEps] = useState(0.001);
  const [ang, setAng] = useState(45);
  const [run, setRun] = useState(false);
  const [s, setS] = useState<Lor>(() => lorStart(0.001));
  useInterval(() => { setS((o) => lorStep(o, 4)); if (s.t > 40) setRun(false); }, run ? 40 : null);
  const W = Math.min(w, 340), H = 250, gh = 74, c = Math.cos((ang * Math.PI) / 180), d = Math.sin((ang * Math.PI) / 180);
  const pr = (p: number[]): P2 => [W / 2 + (p[0] * c + p[1] * d) * (W / 62), H - 8 - p[2] * ((H - 16) / 50)];
  const poly = (l: number[][]) => l.map((p, i) => { const q = pr(p); return `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join('');
  const la = s.a[s.a.length - 1], lb = s.b[s.b.length - 1], A = pr(la), B = pr(lb), gap = Math.hypot(la[0] - lb[0], la[1] - lb[1], la[2] - lb[2]);
  const gx = scale([s.t - (s.a.length - 1) * 0.01, Math.max(16, s.t)], [6, W - 6]), gy = scale([-21, 21], [H + 10 + gh, H + 10]);
  const wave = (l: number[][]) => l.map((p, i) => `${i ? 'L' : 'M'}${gx(s.t - (l.length - 1 - i) * 0.01).toFixed(1)} ${gy(p[0]).toFixed(1)}`).join('');
  const start = (e: number) => { setEps(e); setS(lorStart(e)); };
  const go = () => { if (s.t > 40) setS(lorStart(eps)); if (reduceMotion()) setS((o) => lorStep(o, 500)); else setRun((r) => !r); };
  return (
    <Frame caption="Blauw en rood volgen precies dezelfde regels en beginnen bijna op dezelfde plek. Onderaan de x-waarde van allebei in de tijd.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H + gh + 14} role="img" aria-label="Lorenz-attractor">
          <rect x={0} y={0} width={W} height={H} rx={10} fill="var(--paper-2)" />
          <path d={poly(s.a)} fill="none" stroke="var(--blue)" strokeWidth={1.4} />
          <path d={poly(s.b)} fill="none" stroke="var(--red)" strokeWidth={1.4} strokeOpacity={0.8} />
          <circle cx={A[0]} cy={A[1]} r={7} fill="var(--blue)" stroke="var(--paper)" strokeWidth={2} /><circle cx={B[0]} cy={B[1]} r={5} fill="var(--red)" stroke="var(--paper)" strokeWidth={1.5} />
          <path d={wave(s.a)} fill="none" stroke="var(--blue)" strokeWidth={3} /><path d={wave(s.b)} fill="none" stroke="var(--red)" strokeWidth={1.8} />
        </svg>
      </div>
      <div className="readout"><span>tijd <b>{nl(s.t)}</b></span><span>afstand <b className="r">{gap < 0.01 ? nl(gap, 6) : nl(gap, 2)}</b></span></div>
      <div className="controls"><Slider id="lor-ang" label="draaien" value={ang} min={0} max={180} step={1} onChange={setAng} show={`${ang}°`} /></div>
      <div className="seg"><button aria-pressed={run} onClick={go}>{run ? 'Pauze' : 'Start'}</button><button onClick={() => { setRun(false); setS(lorStart(eps)); }}>Opnieuw</button></div>
      <Seg options={[{ v: 0.001, label: 'Verschil 0,001' }, { v: 0.00001, label: 'Verschil 0,00001' }, { v: 0, label: 'Geen verschil' }]} value={eps} onChange={start} />
    </Frame>
  );
}
