import { useMemo, useRef, useState } from 'react';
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

// ---------- veegmethode (Gauss–Jordan) ----------

type Q = [number, number]; // teller, noemer > 0
const gcd = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const q = (n: number, d = 1): Q => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
const qsub = (a: Q, b: Q) => q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const qmul = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
const qdiv = (a: Q, b: Q) => q(a[0] * b[1], a[1] * b[0]);
const qval = (a: Q) => a[0] / a[1];
const qs = (a: Q) => (a[1] === 1 ? String(a[0]) : `${Math.abs(a[0])}/${a[1]}`).replace(/^-/, '');
const qshow = (a: Q) => (a[0] < 0 ? '−' : '') + qs(a);
const sub = (i: number) => 'R' + '₁₂₃₄₅'[i];

type GStep = { M: Q[][]; op: string; row?: number; pivot?: [number, number] };

function gaussSteps(rows: number[][], vars: string[]): GStep[] {
  let M: Q[][] = rows.map((r) => r.map((v) => q(Math.round(v * 1000), 1000)));
  const steps: GStep[] = [{ M, op: 'Het stelsel als tabel: elke rij is een vergelijking, achter de streep staat de rechterkant.' }];
  const n = M.length, m = M[0].length - 1;
  const pivots: number[] = [];
  let r = 0;
  for (let c = 0; c < m && r < n; c++) {
    // Zoals met de hand: liefst een rij met een 1 (of −1) als spil, dat scheelt breuken.
    let p = r;
    while (p < n && M[p][c][0] === 0) p++;
    if (p === n) continue;
    const one = M.findIndex((row, i) => i >= r && Math.abs(row[c][0]) === 1 && row[c][1] === 1);
    if (one >= 0 && !(Math.abs(M[r][c][0]) === 1 && M[r][c][1] === 1)) p = one;
    if (p !== r) {
      const why = M[r][c][0] === 0 ? `zodat er een getal ≠ 0 bovenaan kolom ${vars[c]} staat` : `zodat er een ${qshow(M[p][c])} bovenaan kolom ${vars[c]} staat (dat scheelt breuken)`;
      M = M.map((row, i) => (i === r ? M[p] : i === p ? M[r] : row));
      steps.push({ M, op: `Wissel ${sub(r)} en ${sub(p)}, ${why}.`, row: r, pivot: [r, c] });
    }
    const f = M[r][c];
    if (!(f[0] === 1 && f[1] === 1)) {
      M = M.map((row, i) => (i === r ? row.map((v) => qdiv(v, f)) : row));
      steps.push({ M, op: `${sub(r)} ← ${sub(r)} : ${f[0] < 0 ? '(' + qshow(f) + ')' : qshow(f)}  — maak een 1 bij ${vars[c]}.`, row: r, pivot: [r, c] });
    }
    for (let i = 0; i < n; i++) {
      if (i === r || M[i][c][0] === 0) continue;
      const g = M[i][c];
      const pr = M[r];
      M = M.map((row, k) => (k === i ? row.map((v, j) => qsub(v, qmul(g, pr[j]))) : row));
      const coef = g[0] === 1 && g[1] === 1 ? '' : g[0] === -1 && g[1] === 1 ? '' : qs(g) + '·';
      steps.push({ M, op: `${sub(i)} ← ${sub(i)} ${g[0] < 0 ? '+' : '−'} ${coef}${sub(r)}  — veeg ${vars[c]} weg uit ${sub(i)}.`, row: i, pivot: [r, c] });
    }
    pivots.push(c);
    r++;
  }
  const bad = M.find((row) => row.slice(0, m).every((v) => v[0] === 0) && row[m][0] !== 0);
  let end: string;
  if (bad) end = `Geen oplossing: een rij zegt 0 = ${qshow(bad[m])}. De vergelijkingen spreken elkaar tegen.`;
  else if (pivots.length < m) {
    const free = vars.slice(0, m).filter((_, c) => !pivots.includes(c));
    end = `Oneindig veel oplossingen: ${free.join(', ')} mag je vrij kiezen; de andere onbekenden volgen daaruit.`;
  } else end = 'Klaar. Lees af: ' + vars.slice(0, m).map((v, c) => `${v} = ${qshow(M[pivots.indexOf(c)][m])}`).join(', ') + '.';
  steps.push({ M, op: end });
  return steps;
}

/** De veegmethode stap voor stap. Bij twee onbekenden ook de twee lijnen: het snijpunt blijft staan. */
export function Gauss({ rows = [[2, 1, 5], [1, -1, 1]], vars = ['x', 'y', 'z', 'w'] }: { rows?: number[][]; vars?: string[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const steps = useMemo(() => gaussSteps(rows, vars), [rows, vars]);
  const [k, setK] = useState(0);
  const st = steps[Math.min(k, steps.length - 1)];
  const m = st.M[0].length - 1;
  const two = m === 2;
  const h = Math.round(Math.min(300, Math.max(200, w * 0.55)));
  const span = 6, aspect = w / h;
  const sx = scale([-span * aspect, span * aspect], [0, w]), sy = scale([-span, span], [h, 0]);
  const cols = ['var(--red)', 'var(--blue)', 'var(--ink-2)'];
  const line = (row: Q[], i: number) => {
    const [a, b, c] = row.map(qval);
    if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) return null;
    let p1: V, p2: V;
    if (Math.abs(b) > 1e-12) { const X = sx.d; p1 = [X[0], (c - a * X[0]) / b]; p2 = [X[1], (c - a * X[1]) / b]; }
    else { const x0 = c / a; p1 = [x0, sy.d[0]]; p2 = [x0, sy.d[1]]; }
    return <line key={i} x1={sx(p1[0])} y1={sy(p1[1])} x2={sx(p2[0])} y2={sy(p2[1])} stroke={cols[i % 3]} strokeWidth={st.row === i ? 3.5 : 2.2} />;
  };
  // snijpunt (als het uniek is) voor de stip
  let X: V | null = null;
  if (two && st.M.length >= 2) {
    const [[a, b, e], [c, d, f]] = st.M.map((r) => r.map(qval));
    const det = a * d - b * c;
    if (Math.abs(det) > 1e-9) X = [(e * d - b * f) / det, (a * f - e * c) / det];
  }
  return (
    <Frame caption={two ? 'Elke rij is een lijn. Vegen verandert de lijnen, maar nooit hun snijpunt: de oplossing blijft dezelfde.' : 'Elke stap verandert één rij. De oplossingen van het stelsel veranderen nooit.'}>
      <div ref={ref}>
        {two && (
          <svg className="fig" width={w} height={h} role="img" aria-label="De vergelijkingen als lijnen">
            <Grid sx={sx} sy={sy} n={14} />
            {st.M.map(line)}
            {X && <circle cx={sx(X[0])} cy={sy(X[1])} r={6} fill="var(--ink)" />}
          </svg>
        )}
        <div className="gmat" role="table" aria-label="Aangevulde matrix" style={{ gridTemplateColumns: `auto repeat(${m}, minmax(0, 1fr)) 6px minmax(0, 1fr)` }}>
          <span />
          {vars.slice(0, m).map((v) => <span key={v} className="gh">{v}</span>)}
          <span />
          <span className="gh">=</span>
          {st.M.map((row, i) => [
            <span key={'l' + i} className="gl" style={{ color: two ? cols[i % 3] : undefined }}>{sub(i)}</span>,
            ...row.slice(0, m).map((v, j) => <span key={i + '-' + j} className={'gc' + (st.row === i ? ' hot' : '') + (st.pivot && st.pivot[0] === i && st.pivot[1] === j ? ' piv' : '')}>{qshow(v)}</span>),
            <span key={'b' + i} className="gbar" />,
            <span key={'r' + i} className={'gc' + (st.row === i ? ' hot' : '')}>{qshow(row[m])}</span>,
          ])}
        </div>
      </div>
      <div className="readout" style={{ minHeight: 48 }}>
        <span className="tiny muted">stap {k} van {steps.length - 1}</span>
        <span>{st.op}</span>
      </div>
      <div className="seg">
        <button onClick={() => setK((v) => Math.max(0, v - 1))} disabled={k === 0}>← Terug</button>
        <button onClick={() => setK((v) => Math.min(steps.length - 1, v + 1))} disabled={k >= steps.length - 1} aria-pressed={k < steps.length - 1}>Volgende stap →</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- singuliere-waardenontbinding ----------

function svd2(a: number, b: number, c: number, d: number) {
  const th = 0.5 * Math.atan2(2 * (a * b + c * d), a * a + c * c - b * b - d * d);
  const v1: V = [Math.cos(th), Math.sin(th)], v2: V = [-Math.sin(th), Math.cos(th)];
  const M = (v: V): V => [a * v[0] + b * v[1], c * v[0] + d * v[1]];
  const w1 = M(v1), w2 = M(v2);
  const s1 = Math.hypot(...w1), s2 = Math.hypot(...w2);
  const u1: V = s1 > 1e-12 ? [w1[0] / s1, w1[1] / s1] : [1, 0];
  const u2: V = s2 > 1e-12 ? [w2[0] / s2, w2[1] / s2] : [-u1[1], u1[0]];
  return { th, v1, v2, s1, s2, u1, u2 };
}

const SVD_PRESETS: { label: string; m: [number, number, number, number] }[] = [
  { label: 'Afschuiving', m: [1, 1, 0, 1] },
  { label: 'Scheef', m: [2, 1, 1, 1] },
  { label: 'Bijna plat', m: [1, 2, 0.5, 1.1] },
  { label: 'Spiegelend', m: [1, 2, 2, 1] },
];

/** Elke matrix is draaien, rekken, draaien: M = U Σ Vᵀ, zichtbaar gemaakt op de eenheidscirkel. */
export function Svd({ m0 = [1, 1, 0, 1] }: { m0?: [number, number, number, number] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [m, setM] = useState(m0);
  const [t, setT] = useState(3);
  const [a, b, c, d] = m;
  const { v1, v2, s1, s2, u1, u2 } = svd2(a, b, c, d);
  const h = Math.round(Math.min(380, Math.max(240, w * 0.66)));
  const R = Math.max(2.2, s1 * 1.15), aspect = w / h;
  const sx = scale([-R * aspect, R * aspect], [0, w]), sy = scale([-R, R], [h, 0]);
  const P = (v: V): V => [sx(v[0]), sy(v[1])];
  // drie fasen: Vᵀ (draaien), Σ (rekken), U (draaien of spiegelen)
  const Vt = (p: V): V => [v1[0] * p[0] + v1[1] * p[1], v2[0] * p[0] + v2[1] * p[1]];
  const S = (p: V): V => [s1 * p[0], s2 * p[1]];
  const U = (p: V): V => [u1[0] * p[0] + u2[0] * p[1], u1[1] * p[0] + u2[1] * p[1]];
  const lerp = (p: V, q2: V, s: number): V => [p[0] + (q2[0] - p[0]) * s, p[1] + (q2[1] - p[1]) * s];
  const rot = (p: V, ang: number): V => [Math.cos(ang) * p[0] - Math.sin(ang) * p[1], Math.sin(ang) * p[0] + Math.cos(ang) * p[1]];
  const angV = -Math.atan2(v1[1], v1[0]);
  const detU = u1[0] * u2[1] - u1[1] * u2[0];
  const angU = Math.atan2(u1[1], u1[0]);
  const stage = (p: V): V => {
    const s = Math.max(0, Math.min(3, t));
    if (s <= 1) return rot(p, angV * s);
    const p1 = Vt(p);
    if (s <= 2) return lerp(p1, S(p1), s - 1);
    const p2 = S(p1);
    return detU > 0 ? rot(p2, angU * (s - 2)) : lerp(p2, U(p2), s - 2);
  };
  const circle = Array.from({ length: 97 }, (_, i) => stage([Math.cos((i / 96) * 2 * Math.PI), Math.sin((i / 96) * 2 * Math.PI)]));
  const O = P([0, 0]);
  const phase = t < 1 ? 'Vᵀ: draaien, tot de rode en blauwe richting op de assen liggen.' : t < 2 ? 'Σ: rekken langs de assen, met factor σ₁ en σ₂.' : t < 3 ? 'U: nog één keer draaien (of spiegelen).' : 'Klaar: de cirkel is een ellips geworden. Dat is precies wat M doet.';
  const set = (i: number) => (v: number) => setM((s0) => { const n = [...s0] as typeof s0; n[i] = v; return n; });
  return (
    <Frame caption="De rode en blauwe pijl zijn de twee richtingen die loodrecht blijven. Hun lengtes aan het eind zijn de singuliere waarden.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Singuliere-waardenontbinding van de eenheidscirkel">
          <Grid sx={sx} sy={sy} n={10} />
          <circle cx={O[0]} cy={O[1]} r={sx(1) - sx(0)} fill="none" stroke="var(--ink-3)" strokeDasharray="4 4" />
          <polygon points={circle.map(P).map((p) => p.join(',')).join(' ')} fill="color-mix(in srgb, var(--red) 12%, transparent)" stroke="var(--ink)" strokeWidth={2} />
          <Arrow from={O} to={P(stage(v1))} color="var(--red)" w={3.5} label="σ₁" />
          <Arrow from={O} to={P(stage(v2))} color="var(--blue)" w={3.5} label="σ₂" />
        </svg>
      </div>
      <div className="readout">
        <span>M = <b>[[{fmt(a)}, {fmt(b)}], [{fmt(c)}, {fmt(d)}]]</b></span>
        <span className="r">σ₁ = <b>{fmt(s1, 3)}</b></span>
        <span className="bl">σ₂ = <b>{fmt(s2, 3)}</b></span>
        <span>{phase}</span>
      </div>
      <div className="controls">
        <Slider id="svd-t" label="fase: Vᵀ → Σ → U" value={t} min={0} max={3} step={0.01} onChange={setT} />
        <Slider id="svd-a" label="a" value={a} min={-2} max={2} step={0.05} onChange={set(0)} />
        <Slider id="svd-b" label="b" value={b} min={-2} max={2} step={0.05} onChange={set(1)} />
        <Slider id="svd-c" label="c" value={c} min={-2} max={2} step={0.05} onChange={set(2)} />
        <Slider id="svd-d" label="d" value={d} min={-2} max={2} step={0.05} onChange={set(3)} />
      </div>
      <div className="seg">
        {SVD_PRESETS.map((p) => <button key={p.label} onClick={() => { setM(p.m); setT(3); }}>{p.label}</button>)}
        <button onClick={() => setT(0)}>Begin bij de cirkel</button>
      </div>
    </Frame>
  );
}
