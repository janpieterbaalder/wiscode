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
  triangle: () => {
    const cx = 92, cy = 96, r = 62, a = (40 * Math.PI) / 180;
    const px = cx + r * Math.cos(a), py = cy - r * Math.sin(a);
    const wx = (t: number) => 182 + (t / (2 * Math.PI)) * 126;
    return (<>
      <line x1="16" y1={cy} x2="312" y2={cy} stroke={mid} />
      <line x1={cx} y1="18" x2={cx} y2="172" stroke={mid} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth="2" />
      <path d={fn((t) => Math.sin(t), 0, 2 * Math.PI, wx, (y) => cy - r * y)} stroke={ink} strokeWidth="2" fill="none" />
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={red} strokeWidth="3" />
      <line x1={px} y1={py} x2={px} y2={cy} stroke={blue} strokeWidth="3" />
      <line x1={px} y1={py} x2={wx(a)} y2={py} stroke={blue} strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1={wx(a)} y1={py} x2={wx(a)} y2={cy} stroke={blue} strokeWidth="3" />
      <circle cx={px} cy={py} r="6" fill={red} /><circle cx={wx(a)} cy={py} r="4.5" fill={blue} />
      <path d={`M${cx + 18} ${cy}A18 18 0 0 0 ${cx + 18 * Math.cos(a)} ${cy - 18 * Math.sin(a)}`} fill="none" stroke={red} strokeWidth="1.6" />
    </>);
  },
  growth: () => {
    const n = 13, bw = 18, x0 = 30, base = 160;
    const h = (i: number) => 22 * 1.06 ** (i * 2.2);
    return (<>
      <line x1="16" y1={base} x2="312" y2={base} stroke={ink} strokeWidth="2" />
      {Array.from({ length: n }, (_, i) => <rect key={i} x={x0 + i * (bw + 3)} y={base - h(i)} width={bw} height={h(i)} fill="var(--red-soft)" stroke={red} strokeWidth="1.4" />)}
      <line x1={x0} y1={base - h(0)} x2={x0 + n * (bw + 3)} y2={base - h(0) - n * 4.4} stroke={blue} strokeWidth="2.2" strokeDasharray="6 4" />
      <text x="30" y="34" fontFamily="var(--mono)" fontSize="15" fill={ink}>1,06¹² ≈ 2</text>
    </>);
  },
  bars: () => {
    const base = 150;
    const bar = (x: number, h: number, c: string, f: string) => <rect x={x} y={base - h} width="34" height={h} fill={f} stroke={c} strokeWidth="2" />;
    return (<>
      <line x1="24" y1={base} x2="140" y2={base} stroke={ink} strokeWidth="2" /><line x1="24" y1="30" x2="24" y2={base} stroke={ink} strokeWidth="2" />
      {bar(40, 100, blue, 'var(--blue-soft)')}{bar(86, 104, blue, 'var(--blue-soft)')}
      <line x1="184" y1={base} x2="300" y2={base} stroke={ink} strokeWidth="2" /><line x1="184" y1="30" x2="184" y2={base} stroke={ink} strokeWidth="2" />
      <path d={`M178 ${base - 14}l12 -5M178 ${base - 6}l12 -5`} stroke={red} strokeWidth="2" />
      {bar(200, 36, red, 'var(--red-soft)')}{bar(246, 112, red, 'var(--red-soft)')}
      <g fontFamily="var(--mono)" fontSize="13" fill={mid} textAnchor="middle"><text x="57" y="172">50</text><text x="103" y="172">52</text><text x="217" y="172">50</text><text x="263" y="172">52</text></g>
    </>);
  },
  wave: () => {
    const x0 = 30, x1 = 290, L = x1 - x0;
    const str = (k: number, y: number, c: string, amp: number) => (<g key={k}>
      <path d={fn((x) => amp * Math.sin((k * Math.PI * (x - x0)) / L), x0, x1, (x) => x, (v) => y - v)} stroke={c} strokeWidth="2.2" fill="none" />
      <path d={fn((x) => -amp * Math.sin((k * Math.PI * (x - x0)) / L), x0, x1, (x) => x, (v) => y - v)} stroke={c} strokeWidth="1.2" fill="none" opacity="0.5" />
      <circle cx={x0} cy={y} r="3.5" fill={ink} /><circle cx={x1} cy={y} r="3.5" fill={ink} />
    </g>);
    return (<>{str(1, 42, ink, 22)}{str(2, 96, red, 18)}{str(3, 146, blue, 16)}
      <g fontFamily="var(--mono)" fontSize="13" fill={mid}><text x="298" y="46">1</text><text x="298" y="100">2</text><text x="298" y="150">3</text></g>
    </>);
  },
  diagonal: () => {
    const rows = ['0110100', '1011001', '0001110', '1100101', '0101011', '1110010'];
    const dx = 26, dy = 20, x0 = 70, y0 = 30;
    return (<g fontFamily="var(--mono)" fontSize="16" textAnchor="middle">
      {rows.map((r, i) => <g key={i}>
        <text x={x0 - 34} y={y0 + i * dy} fill={mid} fontSize="13">{i + 1}</text>
        {[...r].map((d, j) => <text key={j} x={x0 + j * dx} y={y0 + i * dy} fill={i === j ? red : ink} fontWeight={i === j ? 800 : 400}>{d}</text>)}
      </g>)}
      {rows.map((_, i) => <circle key={i} cx={x0 + i * dx} cy={y0 + i * dy - 5} r="10" fill="none" stroke={red} strokeWidth="1.4" />)}
      <line x1={x0 - 14} y1={y0 + 5.4 * dy} x2={x0 + 6.5 * dx} y2={y0 + 5.4 * dy} stroke={ink} />
      {rows.map((r, i) => <text key={i} x={x0 + i * dx} y={y0 + 6.5 * dy} fill={blue} fontWeight="800">{r[i] === '0' ? '1' : '0'}</text>)}
      <text x={x0 + 8.6 * dx} y={y0 + 2 * dy} fill={mid} fontSize="40">∞</text>
    </g>);
  },
  payoff: () => {
    const x0 = 100, y0 = 34, c = 86;
    const cells = [['3 , 3', '0 , 5'], ['5 , 0', '1 , 1']];
    return (<>
      {cells.map((row, i) => row.map((t, j) => {
        const nash = i === 1 && j === 1;
        return <g key={i + '-' + j}>
          <rect x={x0 + j * c} y={y0 + i * 62} width={c} height="62" fill={nash ? 'var(--red-soft)' : 'var(--paper)'} stroke={nash ? red : ink} strokeWidth={nash ? 2.6 : 1.6} />
          <text x={x0 + j * c + c / 2} y={y0 + i * 62 + 37} textAnchor="middle" fontFamily="var(--mono)" fontSize="17" fill={nash ? red : ink}>{t}</text>
        </g>;
      }))}
      <g fontFamily="var(--text)" fontSize="13" fill={blue} fontWeight="700">
        <text x={x0 + c / 2} y="24" textAnchor="middle">zwijg</text><text x={x0 + 1.5 * c} y="24" textAnchor="middle">praat</text>
        <text x={x0 - 10} y={y0 + 36} textAnchor="end">zwijg</text><text x={x0 - 10} y={y0 + 98} textAnchor="end">praat</text>
      </g>
    </>);
  },
  mobius: () => {
    const w = 1.1;
    const P = (u: number, v: number): [number, number, number] => {
      const R = 1 + (v / 2) * Math.cos(u / 2);
      const x = R * Math.cos(u), y = R * Math.sin(u), z = (v / 2) * Math.sin(u / 2);
      return [160 + x * 96, 88 + y * 44 - z * 58, y];
    };
    const n = 72, quads = Array.from({ length: n }, (_, i) => {
      const u0 = (i / n) * 2 * Math.PI, u1 = ((i + 1) / n) * 2 * Math.PI;
      const q = [P(u0, -w), P(u0, w), P(u1, w), P(u1, -w)];
      return { d: path(q.map((p) => [p[0], p[1]] as [number, number])) + 'Z', depth: q.reduce((s, p) => s + p[2], 0) };
    }).sort((a, b) => a.depth - b.depth);
    const curve = (v: number, u0: number, u1: number) => path(Array.from({ length: 241 }, (_, i) => { const p = P(u0 + ((u1 - u0) * i) / 240, v); return [p[0], p[1]] as [number, number]; }));
    return (<>
      {quads.map((q, i) => <path key={i} d={q.d} fill="var(--blue-soft)" stroke={blue} strokeWidth="0.6" strokeOpacity="0.5" />)}
      <path d={curve(w, 0, 4 * Math.PI)} stroke={ink} strokeWidth="2.2" fill="none" />
      <path d={curve(0, 0, 2 * Math.PI)} stroke={red} strokeWidth="2" fill="none" strokeDasharray="6 4" />
    </>);
  },
  hamming: () => {
    const C = [[130, 72], [190, 72], [160, 122]], r = 46;
    const cols = [red, blue, ink];
    const bits: [number, number, string, boolean][] = [[160, 92, '1', false], [134, 112, '0', false], [186, 112, '1', false], [160, 58, '0', true], [104, 62, '1', false], [216, 62, '0', false], [160, 150, '1', false]];
    return (<>
      {C.map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={r} fill="none" stroke={cols[i]} strokeWidth="2.2" />)}
      {bits.map(([x, y, b, bad], i) => <g key={i}>
        {bad && <circle cx={x} cy={y - 5} r="11" fill="var(--red-soft)" stroke={red} strokeWidth="1.6" />}
        <text x={x} y={y} textAnchor="middle" fontFamily="var(--mono)" fontWeight="700" fontSize="16" fill={bad ? red : ink}>{b}</text>
      </g>)}
    </>);
  },
  contour: () => {
    const cx = 150, cy = 92, rot = -0.35;
    const pt = (rx: number, ry: number, t: number): [number, number] => {
      const x = rx * Math.cos(t), y = ry * Math.sin(t);
      return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
    };
    const ell = (k: number) => path(Array.from({ length: 81 }, (_, i) => pt(24 * k, 13 * k, (i / 80) * 2 * Math.PI)));
    const t = 0.9, k = 4, q = pt(24 * k, 13 * k, t);
    let nx = Math.cos(t) / (24 * k), ny = Math.sin(t) / (13 * k);
    [nx, ny] = [nx * Math.cos(rot) - ny * Math.sin(rot), nx * Math.sin(rot) + ny * Math.cos(rot)];
    const m = Math.hypot(nx, ny), L = 44;
    return (<>
      {[1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={ell(j)} fill="none" stroke={j === k ? ink : mid} strokeWidth={j === k ? 2.2 : 1.3} />)}
      <circle cx={cx} cy={cy} r="5" fill={blue} />
      <line x1={q[0]} y1={q[1]} x2={q[0] - (nx / m) * L} y2={q[1] - (ny / m) * L} stroke={red} strokeWidth="3" />
      <circle cx={q[0] - (nx / m) * L} cy={q[1] - (ny / m) * L} r="4" fill={red} />
      <circle cx={q[0]} cy={q[1]} r="6" fill={red} />
    </>);
  },
  polytope: () => {
    const poly: [number, number][] = [[40, 150], [40, 70], [110, 40], [220, 60], [270, 150]];
    const lvl = (k: number) => `M${k} 0L${k + 1.2 * 180} 180`;
    return (<>
      {gridLines()}
      <path d={path(poly) + 'Z'} fill="var(--blue-soft)" stroke={blue} strokeWidth="2.2" />
      {[-40, 60].map((k) => <path key={k} d={lvl(k)} stroke={red} strokeWidth="1.4" strokeDasharray="6 5" opacity="0.7" />)}
      <path d={lvl(148)} stroke={red} strokeWidth="2.6" />
      {poly.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === 3 ? 7 : 4} fill={i === 3 ? red : ink} />)}
    </>);
  },
  table: () => {
    const x0 = 34, y0 = 22, cw = [70, 52, 52, 72], rh = 22, rows = 7;
    const xs = cw.reduce<number[]>((a, w) => [...a, a[a.length - 1] + w], [x0]);
    return (<>
      <rect x={x0} y={y0} width={xs[4] - x0} height={rh} fill="var(--paper)" stroke={ink} strokeWidth="2" />
      <rect x={xs[2]} y={y0 + rh} width={cw[2]} height={rh * (rows - 1)} fill="var(--blue-soft)" />
      <rect x={x0} y={y0 + 3 * rh} width={xs[4] - x0} height={rh} fill="var(--red-soft)" />
      {Array.from({ length: rows + 1 }, (_, i) => <line key={'h' + i} x1={x0} y1={y0 + i * rh} x2={xs[4]} y2={y0 + i * rh} stroke={i < 2 ? ink : faint} strokeWidth={i < 2 ? 2 : 1.2} />)}
      {xs.map((x, i) => <line key={'v' + i} x1={x} y1={y0} x2={x} y2={y0 + rows * rh} stroke={faint} strokeWidth="1.2" />)}
      {Array.from({ length: rows }, (_, i) => cw.map((w, j) => <line key={i + '-' + j} x1={xs[j] + 8} y1={y0 + i * rh + 11} x2={xs[j] + 8 + (w - 16) * (0.45 + 0.5 * Math.abs(Math.sin(i * 3.1 + j * 1.7)))} y2={y0 + i * rh + 11} stroke={i === 0 ? ink : i === 3 ? red : j === 2 ? blue : mid} strokeWidth={i === 0 ? 3 : 2.2} strokeLinecap="round" />))}
      <path d="M280 60h20v90h-20" fill="none" stroke={blue} strokeWidth="2" />
      <text x="292" y="168" textAnchor="middle" fontFamily="var(--mono)" fontSize="15" fill={blue}>Σ</text>
    </>);
  },
  walk: () => {
    let s = 7;
    const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    const S = 124, x0 = 20, y0 = 30;
    const dots = Array.from({ length: 70 }, () => [rnd(), rnd()]);
    const pts: [number, number][] = [[230, 92]];
    for (let i = 0; i < 70; i++) { const d = Math.floor(rnd() * 4), [x, y] = pts[pts.length - 1]; pts.push([x + [9, -9, 0, 0][d], y + [0, 0, 9, -9][d]]); }
    return (<>
      <rect x={x0} y={y0} width={S} height={S} fill="none" stroke={ink} strokeWidth="1.6" />
      <path d={`M${x0} ${y0}A${S} ${S} 0 0 1 ${x0 + S} ${y0 + S}`} fill="none" stroke={ink} strokeWidth="2" />
      {dots.map(([u, v], i) => { const inside = (1 - u) ** 2 + v ** 2 <= 1; return <circle key={i} cx={x0 + u * S} cy={y0 + v * S} r="3" fill={inside ? blue : mid} opacity={inside ? 1 : 0.6} />; })}
      <path d={path(pts)} stroke={red} strokeWidth="2" fill="none" strokeLinejoin="round" />
      <circle cx="230" cy="92" r="5" fill={ink} /><circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="5" fill={red} />
    </>);
  },
  cube: () => {
    const ay = 0.6, ax = 0.45, d = 4.2, f = 230;
    const V = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
    const P = V.map(([x, y, z]) => {
      const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
      const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
      return [190 + (f * x1) / (d + z2), 92 - (f * y2) / (d + z2)];
    });
    const E: [number, number][] = [];
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if ([0, 1, 2].filter((k) => V[i][k] !== V[j][k]).length === 1) E.push([i, j]);
    const face = [2, 3, 7, 6].map((i) => P[i]);
    return (<>
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 9} y={150 - Math.round(i * 0.55) * 9} width="9" height="9" fill="var(--blue-soft)" stroke={blue} strokeWidth="1" />)}
      <line x1="24" y1="154" x2="96" y2="114" stroke={ink} strokeWidth="1.4" />
      <path d={path(face as [number, number][]) + 'Z'} fill="var(--red-soft)" stroke="none" />
      {E.map(([i, j], k) => <line key={k} x1={P[i][0]} y1={P[i][1]} x2={P[j][0]} y2={P[j][1]} stroke={ink} strokeWidth="2" />)}
      <line x1="300" y1="14" x2={(face[0][0] + face[2][0]) / 2} y2={(face[0][1] + face[2][1]) / 2} stroke={red} strokeWidth="1.6" strokeDasharray="5 4" />
    </>);
  },
  packets: () => {
    const N = [[30, 90], [96, 40], [100, 140], [170, 86], [236, 36], [240, 140], [296, 92]];
    const E = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 4], [3, 5], [2, 5], [4, 6], [5, 6]];
    const route = new Set(['0-1', '1-3', '3-5', '5-6']);
    const mid2 = (a: number, b: number, t: number) => [N[a][0] + (N[b][0] - N[a][0]) * t, N[a][1] + (N[b][1] - N[a][1]) * t];
    return (<>
      {E.map(([a, b], i) => <line key={i} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke={route.has(`${a}-${b}`) ? red : faint} strokeWidth={route.has(`${a}-${b}`) ? 2.6 : 2} />)}
      {[[0, 1, 0.5], [1, 3, 0.55], [3, 5, 0.4], [2, 3, 0.5]].map(([a, b, t], i) => { const [x, y] = mid2(a, b, t); return <rect key={i} x={x - 7} y={y - 6} width="14" height="12" rx="2" fill={i === 3 ? 'var(--paper)' : 'var(--blue-soft)'} stroke={blue} strokeWidth="1.6" />; })}
      {N.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="10" fill={i === 0 || i === 6 ? red : 'var(--paper)'} stroke={i === 0 || i === 6 ? red : ink} strokeWidth="2" />)}
    </>);
  },
  attention: () => {
    const toks = ['de', 'kat', 'zat', 'op', 'de', 'mat'];
    const w = [0.15, 0.85, 0.35, 0.5, 0.2];
    const x = (i: number) => 34 + i * 50, y = 138;
    return (<>
      {w.map((v, i) => <path key={i} d={`M${x(5)} ${y - 16}Q${(x(i) + x(5)) / 2} ${y - 40 - (5 - i) * 18} ${x(i)} ${y - 16}`} fill="none" stroke={v > 0.4 ? red : blue} strokeWidth={1 + v * 5} opacity={0.4 + v * 0.6} />)}
      {toks.map((t, i) => <g key={i}>
        <rect x={x(i) - 22} y={y - 14} width="44" height="28" rx="6" fill={i === 5 ? 'var(--red-soft)' : 'var(--paper)'} stroke={i === 5 ? red : ink} strokeWidth="1.8" />
        <text x={x(i)} y={y + 5} textAnchor="middle" fontFamily="var(--mono)" fontSize="14" fill={ink}>{t}</text>
      </g>)}
    </>);
  },
  qubit: () => {
    const cx = 92, cy = 90, r = 58, th = 0.85, ph = 0.7;
    const tip = [cx + r * Math.sin(th) * Math.cos(ph) * 0.95, cy - r * Math.cos(th) + r * Math.sin(th) * Math.sin(ph) * 0.3];
    return (<>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth="2" />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.3} fill="none" stroke={mid} strokeWidth="1.4" strokeDasharray="5 4" />
      <line x1={cx} y1={cy - r - 8} x2={cx} y2={cy + r + 8} stroke={mid} />
      <line x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} stroke={red} strokeWidth="3" />
      <circle cx={tip[0]} cy={tip[1]} r="6" fill={red} />
      <line x1={tip[0]} y1={tip[1]} x2={tip[0]} y2={cy + r * Math.sin(th) * Math.sin(ph) * 0.3} stroke={blue} strokeWidth="1.4" strokeDasharray="4 3" />
      <g fontFamily="var(--mono)" fontSize="15">
        <text x={cx + 8} y={cy - r - 2} fill={ink}>|0⟩</text><text x={cx + 8} y={cy + r + 14} fill={ink}>|1⟩</text>
        <text x="174" y="86" fill={ink}>α|0⟩ + β|1⟩</text>
        <text x="174" y="112" fill={blue} fontSize="14">|α|² + |β|² = 1</text>
      </g>
    </>);
  },
  tests: () => {
    const lines = [[0, 110], [1, 140], [1, 90], [2, 120], [1, 60], [0, 40], [0, 130], [1, 100]];
    const res = [true, true, false, true, true];
    return (<>
      <rect x="20" y="18" width="170" height="146" rx="8" fill="var(--paper)" stroke={faint} strokeWidth="1.6" />
      {lines.map(([ind, w], i) => <line key={i} x1={34 + ind * 16} y1={36 + i * 16} x2={34 + ind * 16 + w * 0.9} y2={36 + i * 16} stroke={i === 3 ? red : mid} strokeWidth="5" strokeLinecap="round" opacity={i === 3 ? 1 : 0.7} />)}
      {res.map((ok, i) => <g key={i}>
        <rect x="206" y={24 + i * 28} width="96" height="22" rx="5" fill={ok ? 'var(--blue-soft)' : 'var(--red-soft)'} stroke={ok ? blue : red} strokeWidth="1.6" />
        <text x="218" y={40 + i * 28} fontFamily="var(--mono)" fontSize="14" fontWeight="700" fill={ok ? blue : red}>{ok ? '✓' : '✗'}</text>
        <line x1="236" y1={35 + i * 28} x2={236 + 30 + (i * 13) % 26} y2={35 + i * 28} stroke={ok ? blue : red} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>)}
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
