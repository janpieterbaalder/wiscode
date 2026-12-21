import { memo, type ReactNode } from 'react';

// Illustraties per cursus: één figuur uit het onderwerp zelf, getekend als
// wetenschappelijke plaat — inktlijnen, één rode en één blauwe hoofdrol.

const W = 320, H = 180;
const ink = 'var(--ink)', red = 'var(--red)', blue = 'var(--blue)', faint = 'var(--line)', mid = 'var(--ink-3)';

function path(pts: [number, number][]): string {
  return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
}
function fn(f: (x: number) => number, x0: number, x1: number, sx: (x: number) => number, sy: (y: number) => number, n = 120): string {
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    pts.push([sx(x), sy(f(x))]);
  }
  return path(pts);
}
const gridLines = (step = 20) => (
  <g stroke={faint} strokeWidth="1">
    {Array.from({ length: Math.floor(W / step) + 1 }, (_, i) => <line key={'v' + i} x1={i * step} y1={0} x2={i * step} y2={H} />)}
    {Array.from({ length: Math.floor(H / step) + 1 }, (_, i) => <line key={'h' + i} x1={0} y1={i * step} x2={W} y2={i * step} />)}
  </g>
);

const arts: Record<string, () => ReactNode> = {
  tangent: () => {
    const sx = (x: number) => 30 + x * 52, sy = (y: number) => 150 - y * 28;
    const f = (x: number) => 0.18 * x ** 3 - 0.9 * x ** 2 + 1.1 * x + 2;
    const a = 3.6, s = 0.54 * a * a - 1.8 * a + 1.1;
    return (<>
      {gridLines()}
      <path d={fn(f, -0.3, 5.4, sx, sy)} stroke={ink} strokeWidth="2.4" fill="none" />
      <path d={`M${sx(a - 1.6)} ${sy(f(a) - 1.6 * s)}L${sx(a + 1.5)} ${sy(f(a) + 1.5 * s)}`} stroke={red} strokeWidth="3" />
      <circle cx={sx(a)} cy={sy(f(a))} r="6" fill={red} />
      <path d={`M${sx(1)} ${sy(f(1))}L${sx(a)} ${sy(f(a))}`} stroke={blue} strokeWidth="1.8" strokeDasharray="5 4" />
      <circle cx={sx(1)} cy={sy(f(1))} r="4.5" fill={blue} />
    </>);
  },
  integral: () => {
    const sx = (x: number) => 24 + x * 46, sy = (y: number) => 160 - y * 34;
    const f = (x: number) => 1.2 + Math.sin(x * 0.9) * 0.9 + x * 0.25;
    const bars = Array.from({ length: 10 }, (_, i) => 0.6 + i * 0.5);
    return (<>
      <line x1="0" y1={sy(0)} x2={W} y2={sy(0)} stroke={mid} />
      {bars.map((x, i) => <rect key={i} x={sx(x)} y={sy(f(x + 0.25))} width={46 * 0.5 - 2} height={sy(0) - sy(f(x + 0.25))} fill={i % 2 ? 'var(--blue-soft)' : 'var(--red-soft)'} stroke={i % 2 ? blue : red} strokeWidth="1.2" />)}
      <path d={fn(f, 0, 6.4, sx, sy)} stroke={ink} strokeWidth="2.6" fill="none" />
    </>);
  },
  matrix: () => {
    const o = [160, 100], A = [[1.1, 0.55], [-0.3, 0.9]];
    const T = (x: number, y: number) => [o[0] + 22 * (A[0][0] * x + A[0][1] * y), o[1] - 22 * (A[1][0] * x + A[1][1] * y)];
    const lines: ReactNode[] = [];
    for (let k = -7; k <= 7; k++) {
      const a = T(k, -5), b = T(k, 5), c = T(-8, k), d = T(8, k);
      lines.push(<line key={'a' + k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={k ? faint : mid} />);
      lines.push(<line key={'b' + k} x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} stroke={k ? faint : mid} />);
    }
    const sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)];
    const i = T(1, 0), j = T(0, 1);
    return (<>
      {lines}
      <polygon points={sq.map((p) => p.join(',')).join(' ')} fill="var(--red-soft)" stroke={red} strokeWidth="1.5" />
      <line x1={o[0]} y1={o[1]} x2={i[0]} y2={i[1]} stroke={red} strokeWidth="3.4" strokeLinecap="round" />
      <line x1={o[0]} y1={o[1]} x2={j[0]} y2={j[1]} stroke={blue} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx={o[0]} cy={o[1]} r="3.5" fill={ink} />
    </>);
  },
  spiral: () => {
    const c = [160, 92];
    const pts: [number, number][] = [];
    for (let t = 0; t < 4.2 * Math.PI; t += 0.05) { const r = 4 * Math.exp(0.21 * t); pts.push([c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]); }
    const roots = Array.from({ length: 7 }, (_, k) => [c[0] + 58 * Math.cos((2 * Math.PI * k) / 7), c[1] - 58 * Math.sin((2 * Math.PI * k) / 7)]);
    return (<>
      <line x1="0" y1={c[1]} x2={W} y2={c[1]} stroke={mid} />
      <line x1={c[0]} y1="0" x2={c[0]} y2={H} stroke={mid} />
      <circle cx={c[0]} cy={c[1]} r="58" fill="none" stroke={blue} strokeWidth="1.5" />
      <polygon points={roots.map((p) => p.join(',')).join(' ')} fill="none" stroke={blue} strokeWidth="1" strokeDasharray="3 3" />
      {roots.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r="4" fill={blue} />)}
      <path d={path(pts)} stroke={red} strokeWidth="2.4" fill="none" />
    </>);
  },
  primes: () => {
    const cells: ReactNode[] = [];
    const isP = (n: number) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const cols = 16, s = 18, x0 = (W - cols * s) / 2, y0 = 18;
    for (let n = 1; n <= cols * 8; n++) {
      const i = (n - 1) % cols, j = Math.floor((n - 1) / cols);
      const p = isP(n);
      cells.push(<rect key={n} x={x0 + i * s + 2} y={y0 + j * s + 2} width={s - 4} height={s - 4} rx="3" fill={p ? red : n % 2 === 0 ? 'var(--paper-3)' : 'none'} stroke={p ? 'none' : faint} />);
    }
    return <>{cells}</>;
  },
  clock: () => {
    const c = [110, 92], R = 64, n = 12;
    const pts = Array.from({ length: n }, (_, k) => [c[0] + R * Math.sin((2 * Math.PI * k) / n), c[1] - R * Math.cos((2 * Math.PI * k) / n)]);
    const chords: ReactNode[] = [];
    for (let k = 0; k < n; k++) { const to = (k * 5) % n; chords.push(<line key={k} x1={pts[k][0]} y1={pts[k][1]} x2={pts[to][0]} y2={pts[to][1]} stroke={red} strokeWidth="1.6" />); }
    return (<>
      <circle cx={c[0]} cy={c[1]} r={R} fill="none" stroke={ink} strokeWidth="2" />
      {chords}
      {pts.map((p, k) => <circle key={k} cx={p[0]} cy={p[1]} r="4" fill={ink} />)}
      <g fontFamily="var(--mono)" fontSize="15" fill={ink}>
        <text x="200" y="70">a ≡ b</text>
        <text x="200" y="96" fill={blue}>(mod n)</text>
        <text x="200" y="128" fill={red}>me ≡ c</text>
      </g>
    </>);
  },
  galton: () => {
    const pegs: ReactNode[] = [];
    for (let r = 0; r < 7; r++) for (let k = 0; k <= r; k++) pegs.push(<circle key={r + '-' + k} cx={160 + (k - r / 2) * 22} cy={18 + r * 13} r="2.6" fill={mid} />);
    const binom = [1, 8, 28, 56, 70, 56, 28, 8, 1];
    const bars = binom.map((b, i) => <rect key={i} x={160 + (i - 4) * 22 - 9} y={170 - b * 0.95} width="18" height={b * 0.95} fill={i === 4 ? red : 'var(--paper-3)'} stroke={i === 4 ? 'none' : mid} />);
    const sx = (x: number) => 160 + x * 22;
    const g = (x: number) => 170 - 70 * 0.95 * Math.exp(-(x * x) / 4);
    const curve: [number, number][] = [];
    for (let x = -5.5; x <= 5.5; x += 0.1) curve.push([sx(x), g(x)]);
    return (<>{pegs}{bars}<path d={path(curve)} stroke={blue} strokeWidth="2.2" fill="none" /></>);
  },
  fourier: () => {
    const sx = (x: number) => 14 + x * 46, sy = (y: number) => 92 - y * 46;
    const sq = (x: number) => (Math.sin(x) >= 0 ? 1 : -1) * 0.8;
    const part = (x: number, n: number) => { let s = 0; for (let k = 1; k <= n; k += 2) s += Math.sin(k * x) / k; return (4 / Math.PI) * s * 0.8; };
    return (<>
      <line x1="0" y1="92" x2={W} y2="92" stroke={mid} />
      <path d={fn(sq, 0, 6.5, sx, sy, 400)} stroke={faint} strokeWidth="2" fill="none" />
      <path d={fn((x) => part(x, 1), 0, 6.5, sx, sy)} stroke={blue} strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
      <path d={fn((x) => part(x, 15), 0, 6.5, sx, sy, 600)} stroke={red} strokeWidth="2.4" fill="none" />
    </>);
  },
  python: () => (<>
    <g fontFamily="var(--mono)" fontSize="15">
      <text x="34" y="52" fill={blue}>def</text><text x="70" y="52" fill={ink}>fib(n):</text>
      <text x="58" y="78" fill={blue}>if</text><text x="80" y="78" fill={ink}>n &lt; 2:</text><text x="150" y="78" fill={blue}>return</text><text x="210" y="78" fill={ink}>n</text>
      <text x="58" y="104" fill={blue}>return</text><text x="118" y="104" fill={ink}>fib(n-1) + fib(n-2)</text>
      <text x="34" y="144" fill={mid}>&gt;&gt;&gt;</text><text x="70" y="144" fill={ink}>fib(10)</text>
      <text x="146" y="144" fill={red}>55</text>
    </g>
    <rect x="22" y="28" width="4" height="84" fill={red} />
  </>),
  sort: () => {
    const vals = [3, 7, 2, 9, 5, 11, 4, 8, 1, 10, 6, 12];
    const sorted = [...vals].sort((a, b) => a - b);
    const bw = 11;
    return (<>
      {vals.map((v, i) => <rect key={'u' + i} x={22 + i * (bw + 2)} y={150 - v * 9} width={bw} height={v * 9} fill={v === 9 || v === 5 ? red : 'var(--paper-3)'} stroke={mid} strokeWidth=".6" />)}
      <path d="M186 96h22m-8-7 8 7-8 7" stroke={ink} strokeWidth="2" fill="none" />
      {sorted.map((v, i) => <rect key={'s' + i} x={216 + i * (bw - 3 + 1)} y={150 - v * 9} width={bw - 3} height={v * 9} fill={blue} opacity={0.35 + v / 20} />)}
    </>);
  },
  bits: () => {
    const bits = [0, 1, 0, 1, 1, 0, 0, 1];
    return (<>
      {bits.map((b, i) => (
        <g key={i}>
          <rect x={24 + i * 35} y="44" width="29" height="44" rx="6" fill={b ? ink : 'none'} stroke={b ? 'none' : mid} strokeWidth="1.5" />
          <text x={38.5 + i * 35} y="73" textAnchor="middle" fontFamily="var(--mono)" fontSize="18" fill={b ? 'var(--paper)' : mid}>{b}</text>
          <text x={38.5 + i * 35} y="108" textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill={mid}>{2 ** (7 - i)}</text>
        </g>
      ))}
      <text x="24" y="150" fontFamily="var(--mono)" fontSize="16" fill={ink}>= 64 + 16 + 8 + 1 =</text>
      <text x="214" y="150" fontFamily="var(--mono)" fontSize="16" fill={red}>89</text>
    </>);
  },
  neuron: () => {
    const layers = [3, 5, 4, 2];
    const pos = layers.map((n, l) => Array.from({ length: n }, (_, k) => [40 + l * 80, 90 + (k - (n - 1) / 2) * 30]));
    const edges: ReactNode[] = [];
    for (let l = 0; l < layers.length - 1; l++) for (const a of pos[l]) for (const b of pos[l + 1]) {
      const w = Math.sin(a[1] * 0.07 + b[1] * 0.11 + l);
      edges.push(<line key={edges.length} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={w > 0 ? red : blue} strokeWidth={0.6 + Math.abs(w) * 1.6} opacity={0.35 + Math.abs(w) * 0.5} />);
    }
    return (<>{edges}{pos.flat().map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="8" fill="var(--paper)" stroke={ink} strokeWidth="2" />)}</>);
  },
  graph: () => {
    const nodes = [[50, 50], [120, 30], [190, 60], [260, 40], [80, 120], [160, 130], [240, 120], [290, 150]];
    const E = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [1, 5], [5, 6], [2, 6], [6, 7], [3, 7]];
    const tree = new Set(['0-1', '0-4', '1-2', '1-5', '2-3', '2-6', '6-7']);
    return (<>
      {E.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={tree.has(`${a}-${b}`) ? red : faint} strokeWidth={tree.has(`${a}-${b}`) ? 2.6 : 2} />)}
      {nodes.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="9" fill={i === 0 ? red : 'var(--paper)'} stroke={i === 0 ? red : ink} strokeWidth="2" />)}
    </>);
  },
  logic: () => (<>
    <path d="M40 50h40a30 30 0 0 1 0 60H40z" fill="none" stroke={ink} strokeWidth="2.2" />
    <path d="M20 65h20M20 95h20M110 80h30" stroke={ink} strokeWidth="2" />
    <path d="M160 50q20 30 0 60q50 0 70-30q-20-30-70-30z" fill="none" stroke={red} strokeWidth="2.2" />
    <path d="M140 80h28M230 80h30" stroke={ink} strokeWidth="2" />
    <circle cx="20" cy="65" r="4" fill={blue} /><circle cx="20" cy="95" r="4" fill={ink} /><circle cx="262" cy="80" r="5" fill={red} />
    <text x="40" y="146" fontFamily="var(--mono)" fontSize="14" fill={mid}>¬(A ∧ B) ≡ ¬A ∨ ¬B</text>
  </>),
  ode: () => {
    const field: ReactNode[] = [];
    for (let x = 20; x < W; x += 24) for (let y = 16; y < H; y += 24) {
      const X = (x - 160) / 50, Y = (90 - y) / 50;
      const dx = Y, dy = -X - 0.3 * Y; const m = Math.hypot(dx, dy) || 1;
      field.push(<line key={x + '-' + y} x1={x - (dx / m) * 7} y1={y + (dy / m) * 7} x2={x + (dx / m) * 7} y2={y - (dy / m) * 7} stroke={mid} strokeWidth="1.2" />);
    }
    const pts: [number, number][] = []; let X = 2.6, Y = 0;
    for (let i = 0; i < 900; i++) { const dx = Y, dy = -X - 0.3 * Y; X += dx * 0.02; Y += dy * 0.02; pts.push([160 + X * 50, 90 - Y * 50]); }
    return (<>{field}<path d={path(pts)} stroke={red} strokeWidth="2.4" fill="none" /></>);
  },
  group: () => {
    const c = [110, 92], R = 58;
    const hex = Array.from({ length: 6 }, (_, k) => [c[0] + R * Math.cos((Math.PI / 3) * k), c[1] + R * Math.sin((Math.PI / 3) * k)]);
    return (<>
      <polygon points={hex.map((p) => p.join(',')).join(' ')} fill="var(--red-soft)" stroke={red} strokeWidth="2.4" />
      {[0, 1, 2].map((k) => <line key={k} x1={hex[k][0]} y1={hex[k][1]} x2={hex[k + 3][0]} y2={hex[k + 3][1]} stroke={blue} strokeDasharray="4 4" />)}
      <path d="M150 30a62 62 0 0 1 24 40" stroke={ink} strokeWidth="2" fill="none" markerEnd="" />
      <g fontFamily="var(--mono)" fontSize="15" fill={ink}><text x="200" y="70">r⁶ = e</text><text x="200" y="98">s² = e</text><text x="200" y="126" fill={red}>srs = r⁻¹</text></g>
    </>);
  },
  epsilon: () => {
    const sx = (x: number) => 20 + x * 40, sy = (y: number) => 150 - y * 90;
    const f = (x: number) => 0.8 + Math.sin(x * 3) / (x + 0.6) * 0.5;
    return (<>
      <rect x="0" y={sy(0.95)} width={W} height={sy(0.65) - sy(0.95)} fill="var(--blue-soft)" />
      <line x1="0" y1={sy(0.8)} x2={W} y2={sy(0.8)} stroke={blue} strokeDasharray="5 4" />
      <line x1={sx(3.4)} y1="0" x2={sx(3.4)} y2={H} stroke={red} strokeWidth="1.6" />
      <path d={fn(f, 0, 7.5, sx, sy, 300)} stroke={ink} strokeWidth="2.2" fill="none" />
      <text x={sx(3.4) + 6} y="20" fontFamily="var(--mono)" fontSize="14" fill={red}>N</text>
      <text x="8" y={sy(0.95) - 6} fontFamily="var(--mono)" fontSize="14" fill={blue}>L ± ε</text>
    </>);
  },
  tree: () => {
    const nodes: ReactNode[] = [];
    const rec = (x: number, y: number, dx: number, d: number, n: number) => {
      if (d > 3) return;
      if (n >= 2) {
        const kids = [[x - dx, y + 38, n - 1], [x + dx, y + 38, n - 2]];
        for (const [kx, ky, kn] of kids) { nodes.push(<line key={nodes.length} x1={x} y1={y} x2={kx} y2={ky} stroke={kn === 2 && d === 1 ? red : mid} strokeWidth="1.6" />); rec(kx, ky, dx / 2, d + 1, kn); }
      }
      nodes.push(<g key={'n' + nodes.length}><circle cx={x} cy={y} r="11" fill="var(--paper)" stroke={n === 2 ? red : ink} strokeWidth="2" /><text x={x} y={y + 4} textAnchor="middle" fontFamily="var(--mono)" fontSize="11" fill={ink}>{n}</text></g>);
    };
    rec(160, 22, 72, 0, 5);
    return <>{nodes}</>;
  },
  lambda: () => (<>
    <text x="160" y="118" textAnchor="middle" fontFamily="var(--display)" fontWeight="800" fontSize="120" fill="none" stroke={ink} strokeWidth="2">λ</text>
    <g fontFamily="var(--mono)" fontSize="13" fill={mid}><text x="20" y="40">map</text><text x="250" y="40">filter</text><text x="20" y="160">reduce</text><text x="246" y="160">compose</text></g>
    <path d="M60 36q60-20 80 10M246 36q-40-20-60 10" stroke={red} strokeWidth="1.6" fill="none" />
    <path d="M70 156q40 10 66-20M240 156q-40 10-56-20" stroke={blue} strokeWidth="1.6" fill="none" />
  </>),
  parser: () => {
    const N = (x: number, y: number, t: string, c = ink) => (<g key={t + x}><rect x={x - 18} y={y - 13} width="36" height="26" rx="7" fill="var(--paper)" stroke={c} strokeWidth="2" /><text x={x} y={y + 5} textAnchor="middle" fontFamily="var(--mono)" fontSize="14" fill={c}>{t}</text></g>);
    return (<>
      <g stroke={mid} strokeWidth="1.6"><line x1="160" y1="30" x2="100" y2="80" /><line x1="160" y1="30" x2="220" y2="80" /><line x1="220" y1="80" x2="180" y2="134" /><line x1="220" y1="80" x2="260" y2="134" /></g>
      {N(160, 30, '+', red)}{N(100, 80, '2')}{N(220, 80, '×', blue)}{N(180, 134, 'x')}{N(260, 134, '3')}
      <text x="24" y="166" fontFamily="var(--mono)" fontSize="14" fill={mid}>"2 + x × 3"</text>
    </>);
  },
  pnp: () => (<>
    <ellipse cx="160" cy="92" rx="140" ry="76" fill="none" stroke={ink} strokeWidth="2" />
    <ellipse cx="130" cy="98" rx="86" ry="50" fill="var(--blue-soft)" stroke={blue} strokeWidth="2" />
    <ellipse cx="108" cy="104" rx="44" ry="28" fill="var(--paper)" stroke={ink} strokeWidth="1.6" />
    <circle cx="232" cy="70" r="16" fill="var(--red-soft)" stroke={red} strokeWidth="2" />
    <g fontFamily="var(--display)" fontWeight="800" fontSize="16"><text x="98" y="109" fill={ink}>P</text><text x="170" y="82" fill={blue}>NP</text><text x="222" y="75" fill={red} fontSize="12">NPC</text></g>
  </>),
  counting: () => {
    const u = 8, x0 = 28, y0 = 46;
    const pie = (k: number, n: number, cx: number, cy: number, r: number) => Array.from({ length: n }, (_, i) => {
      const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      return <path key={i} d={`M${cx} ${cy}L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}Z`} fill={i < k ? 'var(--red-soft)' : 'var(--paper)'} stroke={red} strokeWidth="2" />;
    });
    return (<>
      <rect x={x0} y={y0} width={10 * u} height={10 * u} fill="var(--red-soft)" stroke={red} strokeWidth="2" />
      <g stroke={red} strokeWidth="0.6" opacity="0.7">{Array.from({ length: 9 }, (_, k) => <g key={k}><line x1={x0 + (k + 1) * u} y1={y0} x2={x0 + (k + 1) * u} y2={y0 + 10 * u} /><line x1={x0} y1={y0 + (k + 1) * u} x2={x0 + 10 * u} y2={y0 + (k + 1) * u} /></g>)}</g>
      {[0, 1, 2, 3].map((r) => <rect key={r} x={x0 + 10 * u + 12 + r * (u + 4)} y={y0} width={u} height={10 * u} fill="var(--blue-soft)" stroke={blue} strokeWidth="1.6" />)}
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x0 + 10 * u + 12 + 4 * (u + 4) + 6} y={y0 + 10 * u - (i + 1) * (u + 2) + 2} width={u} height={u} fill="var(--paper)" stroke={ink} strokeWidth="1.4" />)}
      <text x={x0 + 5 * u + 50} y={y0 + 10 * u + 30} textAnchor="middle" fontFamily="var(--mono)" fontSize="15" fill={mid}>1 · 100 + 4 · 10 + 7</text>
      {pie(3, 4, 262, 84, 38)}
      <text x="262" y="148" textAnchor="middle" fontFamily="var(--mono)" fontSize="15" fill={red}>3/4</text>
    </>);
  },
  algebra: () => {
    const cx = 160, top = 58, tilt = 0;
    const pan = (x: number, y: number) => <path d={`M${x - 52} ${y}L${x + 52} ${y}L${x + 40} ${y + 12}L${x - 40} ${y + 12}Z`} fill="var(--paper)" stroke={ink} strokeWidth="2" />;
    const yl = top + tilt, yr = top - tilt;
    return (<>
      <path d={`M${cx} ${top}L${cx - 18} 160L${cx + 18} 160Z`} fill="var(--paper)" stroke={ink} strokeWidth="2" />
      <line x1={cx - 100} y1={yl} x2={cx + 100} y2={yr} stroke={ink} strokeWidth="3" />
      <circle cx={cx} cy={top} r="5" fill={ink} />
      <line x1={cx - 100} y1={yl} x2={cx - 100} y2={yl + 44} stroke={mid} strokeWidth="1.2" />
      <line x1={cx + 100} y1={yr} x2={cx + 100} y2={yr + 44} stroke={mid} strokeWidth="1.2" />
      {pan(cx - 100, yl + 44)}{pan(cx + 100, yr + 44)}
      {[0, 1].map((i) => <g key={i}><rect x={cx - 146 + i * 30} y={yl + 16} width="26" height="26" rx="4" fill="var(--blue-soft)" stroke={blue} strokeWidth="2" /><text x={cx - 133 + i * 30} y={yl + 34} textAnchor="middle" fontFamily="var(--display)" fontStyle="italic" fontWeight="800" fontSize="15" fill={blue}>x</text></g>)}
      {[0, 1, 2].map((i) => <rect key={i} x={cx - 84 + (i % 2) * 14} y={yl + 30 - Math.floor(i / 2) * 14} width="11" height="11" fill="var(--red-soft)" stroke={red} strokeWidth="1.6" />)}
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={cx + 60 + (i % 6) * 14} y={yr + 30 - Math.floor(i / 6) * 14} width="11" height="11" fill="var(--red-soft)" stroke={red} strokeWidth="1.6" />)}
      <text x={cx} y="30" textAnchor="middle" fontFamily="var(--mono)" fontSize="16" fill={ink}>2x + 3 = 11</text>
    </>);
  },
  numbers: () => {
    const sx = (x: number) => 20 + x * 28;
    return (<>
      <line x1="10" y1="100" x2="310" y2="100" stroke={ink} strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => <g key={i}><line x1={sx(i)} y1="94" x2={sx(i)} y2="106" stroke={ink} strokeWidth="1.6" /><text x={sx(i)} y="124" textAnchor="middle" fontFamily="var(--mono)" fontSize="11" fill={mid}>{i}</text></g>)}
      <path d={`M${sx(1)} 100A${14 * Math.SQRT2 * 2} ${14 * Math.SQRT2 * 2} 0 0 1 ${sx(1 + Math.SQRT2)} 100`} stroke={blue} fill="none" strokeWidth="1.5" />
      <circle cx={sx(Math.PI)} cy="100" r="5.5" fill={red} /><text x={sx(Math.PI)} y="84" textAnchor="middle" fontFamily="var(--mono)" fontSize="14" fill={red}>π</text>
      <circle cx={sx(Math.E)} cy="100" r="4.5" fill={blue} /><text x={sx(Math.E)} y="84" textAnchor="middle" fontFamily="var(--mono)" fontSize="14" fill={blue}>e</text>
      <circle cx={sx(Math.SQRT2)} cy="100" r="4" fill={ink} /><text x={sx(Math.SQRT2)} y="84" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill={ink}>√2</text>
      <text x={sx(7.4)} y="66" fontFamily="var(--mono)" fontSize="13" fill={mid}>2·3·7 = 42</text>
    </>);
  },
};

function PlateImpl({ art, className = 'plate' }: { art: string; className?: string }) {
  const draw = arts[art] ?? arts.numbers;
  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ display: 'block', width: '100%' }}>
      {draw()}
    </svg>
  );
}
export const Plate = memo(PlateImpl);
export const plateKeys = Object.keys(arts);
