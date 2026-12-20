import { useRef, useState } from 'react';
import { fmt, scale, Seg, Slider, useDrag, useWidth, Frame } from './kit';

type V = [number, number];

function Arrow({ from, to, color, w = 3, label }: { from: V; to: V; color: string; w?: number; label?: string }) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L;
  const hs = Math.min(12, L * 0.4);
  const bx = to[0] - ux * hs, by = to[1] - uy * hs;
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <polygon points={`${to[0]},${to[1]} ${bx - uy * hs * 0.5},${by + ux * hs * 0.5} ${bx + uy * hs * 0.5},${by - ux * hs * 0.5}`} fill={color} />
      {label && <text x={to[0] + ux * 10 + 4} y={to[1] + uy * 10 + 4} style={{ fill: color, fontWeight: 700, fontSize: 14 }}>{label}</text>}
    </g>
  );
}

function Grid({ sx, sy, n, m = (p: V) => p, faint = true }: { sx: (v: number) => number; sy: (v: number) => number; n: number; m?: (p: V) => V; faint?: boolean }) {
  const lines = [];
  for (let k = -n; k <= n; k++) {
    const a = m([k, -n]), b = m([k, n]), c = m([-n, k]), d = m([n, k]);
    const st = k === 0 ? 'var(--ink-3)' : faint ? 'var(--line)' : 'color-mix(in srgb, var(--blue) 35%, transparent)';
    lines.push(<line key={'a' + k} x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} stroke={st} strokeWidth={k === 0 ? 1.4 : 1} />);
    lines.push(<line key={'b' + k} x1={sx(c[0])} y1={sy(c[1])} x2={sx(d[0])} y2={sy(d[1])} stroke={st} strokeWidth={k === 0 ? 1.4 : 1} />);
  }
  return <g>{lines}</g>;
}

/** Twee vectoren slepen: som, inproduct, hoek en projectie. */
export function Vectors({ a0 = [3, 1], b0 = [1, 2.5], mode0 = 'sum' }: { a0?: V; b0?: V; mode0?: 'sum' | 'dot' | 'scale' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [a, setA] = useState<V>(a0);
  const [b, setB] = useState<V>(b0);
  const [mode, setMode] = useState(mode0);
  const [k, setK] = useState(1.5);
  const h = Math.round(Math.min(420, Math.max(250, w * 0.62)));
  const span = 5.5, aspect = w / h;
  const sx = scale([-span * aspect * 0.55, span * aspect * 0.55 + 1], [0, w]);
  const sy = scale([-span * 0.45, span * 0.55 + 0.5], [h, 0]);
  const P = (v: V): V => [sx(v[0]), sy(v[1])];
  const snap = (v: number) => Math.round(v * 4) / 4;
  const drag = useDrag(svg, (x, y, id) => {
    const v: V = [snap(sx.inv(x)), snap(sy.inv(y))];
    if (id === 'a') setA(v); else setB(v);
  });
  const dot = a[0] * b[0] + a[1] * b[1];
  const la = Math.hypot(...a), lb = Math.hypot(...b);
  const ang = la && lb ? (Math.acos(Math.max(-1, Math.min(1, dot / (la * lb)))) * 180) / Math.PI : 0;
  const proj: V = lb ? [(dot / (lb * lb)) * b[0], (dot / (lb * lb)) * b[1]] : [0, 0];
  const O = P([0, 0]);
  return (
    <Frame caption="Sleep de punten van de pijlen.">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={h} role="img" aria-label="Vectoren">
          <Grid sx={sx} sy={sy} n={12} />
          {mode === 'sum' && (<>
            <line x1={P(a)[0]} y1={P(a)[1]} x2={P([a[0] + b[0], a[1] + b[1]])[0]} y2={P([a[0] + b[0], a[1] + b[1]])[1]} stroke="var(--blue)" strokeDasharray="5 4" strokeWidth={2} />
            <line x1={P(b)[0]} y1={P(b)[1]} x2={P([a[0] + b[0], a[1] + b[1]])[0]} y2={P([a[0] + b[0], a[1] + b[1]])[1]} stroke="var(--red)" strokeDasharray="5 4" strokeWidth={2} />
            <Arrow from={O} to={P([a[0] + b[0], a[1] + b[1]])} color="var(--ink)" w={3.5} label="a+b" />
          </>)}
          {mode === 'dot' && (<>
            <line x1={P(a)[0]} y1={P(a)[1]} x2={P(proj)[0]} y2={P(proj)[1]} stroke="var(--ink-3)" strokeDasharray="4 4" />
            <Arrow from={O} to={P(proj)} color="var(--ink)" w={5} />
          </>)}
          {mode === 'scale' && <Arrow from={O} to={P([a[0] * k, a[1] * k])} color="var(--ink)" w={5} label={`${fmt(k)}·a`} />}
          <Arrow from={O} to={P(a)} color="var(--red)" label="a" />
          {mode !== 'scale' && <Arrow from={O} to={P(b)} color="var(--blue)" label="b" />}
          <circle cx={P(a)[0]} cy={P(a)[1]} r={22} className="hit" {...drag('a')} />
          {mode !== 'scale' && <circle cx={P(b)[0]} cy={P(b)[1]} r={22} className="hit" {...drag('b')} />}
        </svg>
      </div>
      <div className="readout">
        <span className="r">a = <b>({fmt(a[0])}, {fmt(a[1])})</b></span>
        {mode !== 'scale' && <span className="bl">b = <b>({fmt(b[0])}, {fmt(b[1])})</b></span>}
        {mode === 'sum' && <span>a + b = <b>({fmt(a[0] + b[0])}, {fmt(a[1] + b[1])})</b></span>}
        {mode === 'dot' && <><span>a·b = <b>{fmt(dot, 3)}</b></span><span>|a||b|cos θ = <b>{fmt(la * lb * Math.cos((ang * Math.PI) / 180), 3)}</b></span><span>θ = <b>{fmt(ang, 1)}°</b></span></>}
        {mode === 'scale' && <span>|{fmt(k)}·a| = <b>{fmt(Math.abs(k) * la, 3)}</b></span>}
      </div>
      {mode === 'scale' && <div className="controls"><Slider id="vec-k" label="schaal k" value={k} min={-2} max={2.5} step={0.05} onChange={setK} /></div>}
      <Seg options={[{ v: 'sum', label: 'Optellen' }, { v: 'dot', label: 'Inproduct' }, { v: 'scale', label: 'Schalen' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

const PRESETS: { label: string; m: [number, number, number, number] }[] = [
  { label: 'Identiteit', m: [1, 0, 0, 1] },
  { label: 'Draaiing 45°', m: [0.707, -0.707, 0.707, 0.707] },
  { label: 'Afschuiving', m: [1, 1, 0, 1] },
  { label: 'Spiegeling', m: [1, 0, 0, -1] },
  { label: 'Rekken', m: [2, 0, 0, 0.5] },
  { label: 'Projectie', m: [1, 0, 0, 0] },
  { label: 'Fibonacci', m: [1, 1, 1, 0] },
];

/** Een 2×2-matrix als transformatie van het vlak. */
export function Matrix({ m0 = [1, 1, 0, 1], showEigen = false, showDet = true }: { m0?: [number, number, number, number]; showEigen?: boolean; showDet?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [m, setM] = useState(m0);
  const [t, setT] = useState(1);
  const [eig, setEig] = useState(showEigen);
  const h = Math.round(Math.min(420, Math.max(260, w * 0.66)));
  const span = 4.2, aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]);
  const sy = scale([-span, span], [h, 0]);
  const [a, b, c, d] = m;
  // interpolatie van identiteit naar M voor de animatieschuif
  const A = [1 + (a - 1) * t, b * t, c * t, 1 + (d - 1) * t];
  const T = (p: V): V => [A[0] * p[0] + A[1] * p[1], A[2] * p[0] + A[3] * p[1]];
  const P = (v: V): V => [sx(v[0]), sy(v[1])];
  const det = a * d - b * c;
  const tr = a + d;
  const disc = tr * tr - 4 * det;
  const eigs: { l: number; v: V }[] = [];
  if (disc >= -1e-9) {
    const s = Math.sqrt(Math.max(0, disc));
    for (const l of disc < 1e-9 ? [tr / 2] : [(tr + s) / 2, (tr - s) / 2]) {
      let v: V = Math.abs(b) > 1e-9 ? [b, l - a] : Math.abs(c) > 1e-9 ? [l - d, c] : (Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1]);
      const n = Math.hypot(...v); v = [v[0] / n, v[1] / n];
      eigs.push({ l, v });
      if (Math.abs(b) < 1e-9 && Math.abs(c) < 1e-9 && disc < 1e-9) eigs.push({ l, v: [0, 1] });
    }
  }
  const sq = [T([0, 0]), T([1, 0]), T([1, 1]), T([0, 1])].map(P);
  const O = P([0, 0]);
  const set = (i: number) => (v: number) => setM((s) => { const n = [...s] as typeof s; n[i] = v; return n; });
  return (
    <Frame caption="De rode pijl is waar (1, 0) heen gaat, de blauwe waar (0, 1) heen gaat. De kolommen van de matrix.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Lineaire transformatie">
          <Grid sx={sx} sy={sy} n={14} />
          <Grid sx={sx} sy={sy} n={14} m={T} faint={false} />
          <polygon points={sq.map((p) => p.join(',')).join(' ')} fill="color-mix(in srgb, var(--red) 16%, transparent)" stroke="var(--red)" strokeWidth={1.5} />
          {eig && eigs.map((e, i) => {
            const p1 = P([e.v[0] * 20, e.v[1] * 20]), p2 = P([-e.v[0] * 20, -e.v[1] * 20]);
            return <g key={i}><line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke="var(--ink)" strokeWidth={1.4} strokeDasharray="6 5" /><Arrow from={O} to={P(T(e.v))} color="var(--ink)" w={2.5} /></g>;
          })}
          <Arrow from={O} to={P(T([1, 0]))} color="var(--red)" w={3.5} label="î" />
          <Arrow from={O} to={P(T([0, 1]))} color="var(--blue)" w={3.5} label="ĵ" />
        </svg>
      </div>
      <div className="readout">
        <span>M = <b>[[{fmt(a)}, {fmt(b)}], [{fmt(c)}, {fmt(d)}]]</b></span>
        {showDet && <span className="r">det = <b>{fmt(det, 3)}</b></span>}
        {eig && (eigs.length ? eigs.map((e, i) => <span key={i}>λ<sub>{i + 1}</sub> = <b>{fmt(e.l, 3)}</b></span>) : <span>geen reële eigenwaarden (draaiing)</span>)}
      </div>
      <div className="controls">
        <Slider id="m-a" label="a (î → x)" value={a} min={-3} max={3} step={0.05} onChange={set(0)} />
        <Slider id="m-c" label="c (î → y)" value={c} min={-3} max={3} step={0.05} onChange={set(2)} />
        <Slider id="m-b" label="b (ĵ → x)" value={b} min={-3} max={3} step={0.05} onChange={set(1)} />
        <Slider id="m-d" label="d (ĵ → y)" value={d} min={-3} max={3} step={0.05} onChange={set(3)} />
        <Slider id="m-t" label="van identiteit naar M" value={t} min={0} max={1} step={0.01} onChange={setT} />
      </div>
      <div className="seg">
        {PRESETS.map((p) => <button key={p.label} onClick={() => { setM(p.m); setT(1); }}>{p.label}</button>)}
        <button aria-pressed={eig} onClick={() => setEig((e) => !e)}>Eigenvectoren</button>
      </div>
    </Frame>
  );
}
