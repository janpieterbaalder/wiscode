import { useMemo, useRef, useState } from 'react';
import { Frame, Seg, Slider, reduceMotion, scale, useDrag, useInterval, useWidth, type Scale } from './kit';

// Figuren voor de cursus Analyse in meer dimensies.

const nl = (v: number, d = 1) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
type P2 = [number, number];
type Fn = (x: number, y: number) => number;
type Land = { label: string; f: Fn; lo: number; hi: number; step: number };

const bump = (h: number, a: number, b: number, s: number): Fn => (x, y) => h * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / s);
const h1 = bump(5, 1.2, 1, 1.7), h2 = bump(3.4, -1.3, -0.9, 1.3);
const LANDS: Record<string, Land> = {
  heuvels: { label: 'Twee heuvels', f: (x, y) => h1(x, y) + h2(x, y), lo: 0, hi: 5.1, step: 0.5 },
  kom: { label: 'Kom', f: (x, y) => x * x + y * y, lo: 0, hi: 18, step: 2 },
  zadel: { label: 'Zadel', f: (x, y) => x * x - y * y, lo: -9, hi: 9, step: 2 },
  helling: { label: 'Schuin vlak', f: (x, y) => 0.5 * x + y, lo: -4.5, hi: 4.5, step: 1 },
};
const dx = (f: Fn, x: number, y: number) => (f(x + 1e-4, y) - f(x - 1e-4, y)) / 2e-4;
const dy = (f: Fn, x: number, y: number) => (f(x, y + 1e-4) - f(x, y - 1e-4)) / 2e-4;

/** Hoogtelijn als SVG-pad (marching squares). */
function contour(f: Fn, level: number, dom: [number, number], sx: Scale, sy: Scale, n = 56): string {
  const [a, b] = dom, h = (b - a) / n, v: number[][] = [];
  for (let j = 0; j <= n; j++) { v.push([]); for (let i = 0; i <= n; i++) v[j].push(f(a + i * h, a + j * h) - level); }
  let d = '';
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const c = [v[j][i], v[j][i + 1], v[j + 1][i + 1], v[j + 1][i]];
    const at: P2[] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
    const cut: P2[] = [];
    for (let k = 0; k < 4; k++) { const p = c[k], q = c[(k + 1) % 4]; if (p > 0 !== q > 0) { const t = p / (p - q), A = at[k], B = at[(k + 1) % 4]; cut.push([a + (A[0] + t * (B[0] - A[0])) * h, a + (A[1] + t * (B[1] - A[1])) * h]); } }
    for (let k = 0; k + 1 < cut.length; k += 2) d += `M${sx(cut[k][0]).toFixed(1)} ${sy(cut[k][1]).toFixed(1)}L${sx(cut[k + 1][0]).toFixed(1)} ${sy(cut[k + 1][1]).toFixed(1)}`;
  }
  return d;
}

function MapLayer({ land, dom, sx, sy }: { land: Land; dom: [number, number]; sx: Scale; sy: Scale }) {
  const { cells, lines } = useMemo(() => {
    const n = 24, [a, b] = dom, h = (b - a) / n, cw = Math.abs(sx(h) - sx(0)) + 0.6;
    const cells: { x: number; y: number; t: number }[] = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) cells.push({ x: sx(a + i * h), y: sy(a + (j + 1) * h), t: Math.min(1, Math.max(0, (land.f(a + (i + 0.5) * h, a + (j + 0.5) * h) - land.lo) / (land.hi - land.lo))) });
    const lines: string[] = [];
    for (let l = land.lo + land.step; l < land.hi; l += land.step) lines.push(contour(land.f, l, dom, sx, sy));
    return { cells: cells.map((c) => ({ ...c, cw })), lines };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [land, dom[0], dom[1], sx.r[1], sy.r[0]]);
  return <g>{cells.map((c, i) => <rect key={i} x={c.x} y={c.y} width={c.cw} height={c.cw} fill={`color-mix(in srgb, var(--blue) ${Math.round(6 + c.t * 58)}%, var(--paper))`} />)}{lines.map((d, i) => <path key={i} d={d} fill="none" stroke="var(--ink-2)" strokeWidth={1} />)}</g>;
}

function Arrow({ x, y, dx: ax, dy: ay, color, w = 3 }: { x: number; y: number; dx: number; dy: number; color: string; w?: number }) {
  const L = Math.hypot(ax, ay);
  if (L < 2) return null;
  const ux = ax / L, uy = ay / L, s = Math.min(9, L * 0.6), X = x + ax, Y = y + ay;
  return <g><line x1={x} y1={y} x2={X - ux * s * 0.7} y2={Y - uy * s * 0.7} stroke={color} strokeWidth={w} /><path d={`M${X} ${Y}L${X - ux * s - uy * s * 0.55} ${Y - uy * s + ux * s * 0.55}L${X - ux * s + uy * s * 0.55} ${Y - uy * s - ux * s * 0.55}Z`} fill={color} /></g>;
}

const DOM: [number, number] = [-3, 3];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const landSeg = (keys: string[], v: string, set: (k: string) => void) => <Seg options={keys.map((k) => ({ v: k, label: LANDS[k].label }))} value={v} onChange={set} />;

// ---------- landschap en kaart ----------

/** Hetzelfde landschap als berg in 3D en als kaart met hoogtelijnen. */
export function Landscape({ land0 = 'heuvels', view0 = '3d' }: { land0?: string; view0?: '3d' | 'kaart' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [land, setLand] = useState(land0 in LANDS ? land0 : 'heuvels');
  const [view, setView] = useState(view0);
  const [ang, setAng] = useState(30);
  const [p, setP] = useState<P2>([0.5, -0.5]);
  const L = LANDS[land], size = Math.min(w, 330), H = view === '3d' ? Math.round(size * 0.82) : size;
  const sx = scale(DOM, [8, size - 8]), sy = scale(DOM, [size - 8, 8]);
  const drag = useDrag(svg, (x, y) => setP([clamp(sx.inv(x), -3, 3), clamp(sy.inv(y), -3, 3)]));
  const a = (ang * Math.PI) / 180, k = size / 9.2, zk = (size * 0.4) / (L.hi - L.lo), mid = (L.hi + L.lo) / 2;
  const proj = (x: number, y: number, z: number): [number, number, number] => { const X = x * Math.cos(a) - y * Math.sin(a), Y = -x * Math.sin(a) - y * Math.cos(a); return [size / 2 + X * k, H * 0.53 + Y * k * 0.52 - (z - mid) * zk, Y]; };
  const quads = useMemo(() => {
    if (view !== '3d') return [];
    const n = 26, h = 6 / n, out: { d: string; depth: number; t: number }[] = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const c = ([[0, 0], [1, 0], [1, 1], [0, 1]] as P2[]).map(([u, v]) => { const x = -3 + (i + u) * h, y = -3 + (j + v) * h; return proj(x, y, L.f(x, y)); });
      out.push({ d: `M${c.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`, depth: c.reduce((s, q) => s + q[2], 0) / 4, t: clamp((L.f(-3 + (i + 0.5) * h, -3 + (j + 0.5) * h) - L.lo) / (L.hi - L.lo), 0, 1) });
    }
    return out.sort((q, r) => q.depth - r.depth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [land, view, ang, size]);
  const z = L.f(p[0], p[1]), P = proj(p[0], p[1], z);
  return (
    <Frame caption={view === '3d' ? 'Het landschap van opzij. Hoe blauwer, hoe hoger. De rode stip ligt op de plek (x, y).' : 'Hetzelfde landschap van bovenaf. Elke lijn verbindt plekken met dezelfde hoogte. Sleep de rode stip.'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={size} height={H} role="img" aria-label={`${L.label}, ${view === '3d' ? 'ruimtelijk' : 'als kaart'}`}>
          {view === '3d' ? <>
            {quads.map((q, i) => <path key={i} d={q.d} fill={`color-mix(in srgb, var(--blue) ${Math.round(8 + q.t * 72)}%, var(--paper))`} stroke="var(--ink-3)" strokeWidth={0.4} />)}
            <circle cx={P[0]} cy={P[1]} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
          </> : <>
            <MapLayer land={L} dom={DOM} sx={sx} sy={sy} />
            <circle cx={sx(p[0])} cy={sy(p[1])} r={8} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
          </>}
        </svg>
      </div>
      <div className="readout"><span>x = <b>{nl(p[0])}</b></span><span>y = <b>{nl(p[1])}</b></span><span>hoogte <b className="r">{nl(z)}</b></span></div>
      {view === '3d' && <div className="controls"><Slider id="land-ang" label="draaien" value={ang} min={0} max={359} step={1} onChange={setAng} show={`${ang}°`} /></div>}
      <Seg options={[{ v: '3d', label: 'Landschap' }, { v: 'kaart', label: 'Kaart' }]} value={view} onChange={setView} />
      {landSeg(['heuvels', 'kom', 'zadel', 'helling'], land, setLand)}
    </Frame>
  );
}

// ---------- partiële afgeleide ----------

/** Snijd het landschap door in één richting en lees de helling van de doorsnede af. */
export function Partial({ land0 = 'heuvels' }: { land0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [land, setLand] = useState(land0 in LANDS ? land0 : 'heuvels');
  const [ax, setAx] = useState<'x' | 'y'>('x');
  const [p, setP] = useState<P2>([0, 0.5]);
  const L = LANDS[land], W = Math.min(w, 340), S = Math.min(W, 250), gh = 132, off = (W - S) / 2;
  const sx = scale(DOM, [off + 4, off + S - 4]), sy = scale(DOM, [S - 4, 4]);
  const drag = useDrag(svg, (x, y) => setP([clamp(sx.inv(x), -3, 3), clamp(sy.inv(y), -3, 3)]));
  const g = (t: number) => (ax === 'x' ? L.f(t, p[1]) : L.f(p[0], t));
  const t0 = ax === 'x' ? p[0] : p[1], slope = ax === 'x' ? dx(L.f, p[0], p[1]) : dy(L.f, p[0], p[1]);
  const pad = (L.hi - L.lo) * 0.08;
  const tx = scale(DOM, [off + 4, off + S - 4]), ty = scale([L.lo - pad, L.hi + pad], [S + 14 + gh, S + 14]);
  const path = Array.from({ length: 121 }, (_, i) => { const t = -3 + i / 20; return `${i ? 'L' : 'M'}${tx(t).toFixed(1)} ${ty(g(t)).toFixed(1)}`; }).join('');
  const T = (d: number) => [tx(t0 + d), ty(g(t0) + slope * d)] as P2;
  const len = Math.min(1.1, (22 / Math.max(1, Math.abs(slope) * Math.abs(ty(1) - ty(0)))) * 2 + 0.25);
  return (
    <Frame caption={`Boven de kaart, onder de doorsnede langs de rode lijn. Je loopt alleen ${ax === 'x' ? 'naar het oosten, dus y staat stil' : 'naar het noorden, dus x staat stil'}. De helling van de doorsnede is de partiële afgeleide.`}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={S + gh + 22} role="img" aria-label="Kaart en doorsnede">
          <MapLayer land={L} dom={DOM} sx={sx} sy={sy} />
          {ax === 'x' ? <line x1={sx(-3)} x2={sx(3)} y1={sy(p[1])} y2={sy(p[1])} stroke="var(--red)" strokeWidth={2.5} /> : <line x1={sx(p[0])} x2={sx(p[0])} y1={sy(-3)} y2={sy(3)} stroke="var(--red)" strokeWidth={2.5} />}
          <rect x={off + 4} y={S + 14} width={S - 8} height={gh} fill="var(--paper-2)" />
          <path d={path} fill="none" stroke="var(--blue)" strokeWidth={3} />
          <line x1={T(-len)[0]} y1={T(-len)[1]} x2={T(len)[0]} y2={T(len)[1]} stroke="var(--red)" strokeWidth={3} />
          <circle cx={tx(t0)} cy={ty(g(t0))} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
          <circle cx={sx(p[0])} cy={sy(p[1])} r={8} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout"><span>plek ({nl(p[0])}; {nl(p[1])})</span><span>hoogte <b>{nl(L.f(p[0], p[1]))}</b></span><span>helling naar het {ax === 'x' ? 'oosten' : 'noorden'} <b className="r">{nl(slope, 2)}</b></span></div>
      <Seg options={[{ v: 'x', label: 'Loop naar het oosten' }, { v: 'y', label: 'Loop naar het noorden' }]} value={ax} onChange={setAx} />
      {landSeg(['heuvels', 'kom', 'zadel'], land, setLand)}
    </Frame>
  );
}

// ---------- gradiënt ----------

/** De gradiënt als pijl, de helling in elke richting, en een klim langs de steilste weg. */
export function Gradient({ land0 = 'heuvels' }: { land0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [land, setLand] = useState(land0 in LANDS ? land0 : 'heuvels');
  const [dir, setDir] = useState(0);
  const [p, setP] = useState<P2>([-0.3, 1.4]);
  const [trail, setTrail] = useState<P2[]>([]);
  const L = LANDS[land], S = Math.min(w, 320);
  const sx = scale(DOM, [6, S - 6]), sy = scale(DOM, [S - 6, 6]);
  const drag = useDrag(svg, (x, y) => { setTrail([]); setP([clamp(sx.inv(x), -3, 3), clamp(sy.inv(y), -3, 3)]); });
  const gx = dx(L.f, p[0], p[1]), gy = dy(L.f, p[0], p[1]), len = Math.hypot(gx, gy);
  const a = (dir * Math.PI) / 180, slope = gx * Math.cos(a) + gy * Math.sin(a);
  const k = len > 0 ? Math.min(74, 22 + len * 14) / len : 0;
  const climb = () => {
    let [x, y] = p; const out: P2[] = [[x, y]];
    for (let i = 0; i < 900; i++) { const u = dx(L.f, x, y), v = dy(L.f, x, y), n = Math.hypot(u, v); if (n < 0.02) break; const s = Math.min(0.03, n * 0.05); x += (u / n) * s; y += (v / n) * s; if (Math.abs(x) > 3 || Math.abs(y) > 3) break; out.push([x, y]); }
    setTrail(out);
  };
  return (
    <Frame caption="De rode pijl is de gradiënt: de steilste weg omhoog. Draai met de schuif jouw eigen pijl en kijk hoe steil het is in die richting. Sleep de stip naar een andere plek.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={S} height={S} role="img" aria-label="Kaart met gradiënt">
          <MapLayer land={L} dom={DOM} sx={sx} sy={sy} />
          <path d={contour(L.f, L.f(p[0], p[1]), DOM, sx, sy)} fill="none" stroke="var(--ink)" strokeWidth={2.5} />
          {trail.length > 1 && <path d={trail.map((q, i) => `${i ? 'L' : 'M'}${sx(q[0]).toFixed(1)} ${sy(q[1]).toFixed(1)}`).join('')} fill="none" stroke="var(--red)" strokeWidth={3} strokeDasharray="6 4" />}
          <Arrow x={sx(p[0])} y={sy(p[1])} dx={56 * Math.cos(a)} dy={-56 * Math.sin(a)} color="var(--ink)" />
          <Arrow x={sx(p[0])} y={sy(p[1])} dx={gx * k} dy={-gy * k} color="var(--red)" w={4} />
          <circle cx={sx(p[0])} cy={sy(p[1])} r={8} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout"><span>gradiënt (<b>{nl(gx)}</b>; <b>{nl(gy)}</b>)</span><span>steilste helling <b className="r">{nl(len)}</b></span><span>in jouw richting <b>{nl(slope)}</b></span></div>
      <div className="controls"><Slider id="grad-dir" label="jouw richting" value={dir} min={0} max={359} step={1} onChange={setDir} show={`${dir}°`} /></div>
      <div className="seg"><button onClick={climb}>Klim steeds zo steil mogelijk</button><button onClick={() => setTrail([])}>Wis pad</button></div>
      {landSeg(['heuvels', 'kom', 'zadel'], land, (v) => { setTrail([]); setLand(v); })}
    </Frame>
  );
}

// ---------- Lagrange ----------

type Con = { label: string; land: Land; dom: [number, number]; path: (t: number) => P2; g: Fn; note: string; dec: number };
const CONS: Record<string, Con> = {
  berg: { label: 'Wandelpad', land: LANDS.heuvels, dom: DOM, path: (t) => [1.8 * Math.cos(2 * Math.PI * t), 1.8 * Math.sin(2 * Math.PI * t)], g: (x, y) => x * x + y * y, note: 'Een rond pad door de heuvels', dec: 2 },
  hek: { label: 'Rechthoek', land: { label: 'x · y', f: (x, y) => x * y, lo: 0, hi: 100, step: 10 }, dom: [0, 10], path: (t) => [10 * t, 10 - 10 * t], g: (x, y) => x + y, note: 'Rechthoeken met x + y = 10, hoogte is de oppervlakte x · y', dec: 1 },
};

/** Loop over een pad en zoek het hoogste punt: daar raakt het pad de hoogtelijn. */
export function Lagrange({ mode0 = 'berg' }: { mode0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0 in CONS ? mode0 : 'berg');
  const [t, setT] = useState(0.3);
  const C = CONS[mode], f = C.land.f, S = Math.min(w, 320);
  const sx = scale(C.dom, [6, S - 6]), sy = scale(C.dom, [S - 6, 6]);
  const [x, y] = C.path(t), v = f(x, y);
  const F: P2 = [dx(f, x, y), dy(f, x, y)], G: P2 = [dx(C.g, x, y), dy(C.g, x, y)];
  const nf = Math.hypot(...F), ng = Math.hypot(...G), cos = nf * ng > 1e-9 ? (F[0] * G[0] + F[1] * G[1]) / (nf * ng) : 0;
  const deg = (Math.acos(clamp(Math.abs(cos), 0, 1)) * 180) / Math.PI;
  const best = useMemo(() => Math.max(...Array.from({ length: 2001 }, (_, i) => f(...C.path(i / 2000)))), [C, f]);
  const lvl = useMemo(() => contour(f, v, C.dom, sx, sy, 80), [mode, t, S]); // eslint-disable-line react-hooks/exhaustive-deps
  const top = v > best * 0.999;
  const gw = S, gh = 70, gy = scale([C.land.lo, best * 1.08], [S + gh + 10, S + 14]), gx = scale([0, 1], [6, S - 6]);
  return (
    <Frame caption={`${C.note}. De dikke lijn door de rode stip is de hoogtelijn waar je nu op staat. Onderaan de hoogte langs het pad. Schuif naar het hoogste punt.`}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={gw} height={S + gh + 14} role="img" aria-label="Kaart met pad en gradiënten">
          <MapLayer land={C.land} dom={C.dom} sx={sx} sy={sy} />
          <path d={lvl} fill="none" stroke="var(--ink)" strokeWidth={2.5} />
          <path d={Array.from({ length: 121 }, (_, i) => { const q = C.path(i / 120); return `${i ? 'L' : 'M'}${sx(q[0]).toFixed(1)} ${sy(q[1]).toFixed(1)}`; }).join('')} fill="none" stroke="var(--warn)" strokeWidth={4} />
          {ng > 0 && <Arrow x={sx(x)} y={sy(y)} dx={(G[0] / ng) * 42} dy={(-G[1] / ng) * 42} color="var(--blue)" w={4} />}
          {nf > 1e-6 && <Arrow x={sx(x)} y={sy(y)} dx={(F[0] / nf) * 60} dy={(-F[1] / nf) * 60} color="var(--red)" />}
          <circle cx={sx(x)} cy={sy(y)} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
          <path d={Array.from({ length: 201 }, (_, i) => `${i ? 'L' : 'M'}${gx(i / 200).toFixed(1)} ${gy(f(...C.path(i / 200))).toFixed(1)}`).join('')} fill="none" stroke="var(--warn)" strokeWidth={2.5} />
          <circle cx={gx(t)} cy={gy(v)} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>({nl(x)}; {nl(y)})</span><span>hoogte <b className="r">{nl(v, C.dec)}</b></span><span>hoek tussen de pijlen <b>{nl(deg, 0)}°</b></span>{top && <span><b className="bl">hoogste punt van het pad</b></span>}</div>
      <div className="controls"><Slider id="lag-t" label="plek op het pad" value={t} min={0} max={1} step={0.005} onChange={setT} show={`${Math.round(t * 100)} %`} /></div>
      <Seg options={Object.entries(CONS).map(([v2, o]) => ({ v: v2, label: o.label }))} value={mode} onChange={(m) => { setMode(m); setT(0.3); }} />
    </Frame>
  );
}

// ---------- dubbele integraal ----------

const dome: Fn = (x, y) => 8 - x * x - y * y;

/** Het volume onder een koepel, benaderd met steeds smallere blokken. */
export function DoubleSum() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(2);
  const [mid, setMid] = useState<'hoek' | 'midden'>('hoek');
  const S = Math.min(w, 330), H = Math.round(S * 0.95), h = 2 / n, u = S * 0.235, zk = (H * 0.45) / 8;
  const P = (x: number, y: number, z: number) => `${(S / 2 + (x - y) * u * 0.87).toFixed(1)} ${(H - 10 - 4 * u * 0.5 + (x + y) * u * 0.5 - z * zk).toFixed(1)}`;
  const boxes: { i: number; j: number; z: number }[] = [];
  let sum = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const o = mid === 'midden' ? 0.5 : 0, z = dome((i + o) * h, (j + o) * h); sum += z * h * h; boxes.push({ i, j, z }); }
  boxes.sort((a, b) => a.i + a.j - b.i - b.j);
  const exact = 64 / 3;
  const face = (pts: string[], c: number) => <path d={`M${pts.join('L')}Z`} fill={`color-mix(in srgb, var(--blue) ${c}%, var(--paper))`} stroke="var(--ink-2)" strokeWidth={n > 8 ? 0.4 : 0.9} />;
  return (
    <Frame caption="Het volume onder 8 − x² − y², boven een vierkant van 2 bij 2. Elk blok heeft een vierkante bodem en is zo hoog als het dak op één punt van die bodem.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={H} role="img" aria-label={`${n * n} blokken onder een koepel`}>
          {boxes.map(({ i, j, z }) => { const x0 = i * h, x1 = x0 + h, y0 = j * h, y1 = y0 + h; return <g key={`${i}-${j}`}>{face([P(x1, y0, 0), P(x1, y1, 0), P(x1, y1, z), P(x1, y0, z)], 58)}{face([P(x0, y1, 0), P(x1, y1, 0), P(x1, y1, z), P(x0, y1, z)], 40)}{face([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], 20)}</g>; })}
        </svg>
      </div>
      <div className="readout"><span><b>{n * n}</b> {n === 1 ? 'blok' : 'blokken'}</span><span>samen <b className="r">{nl(sum, 2)}</b></span><span>echt volume <b>{nl(exact, 2)}</b></span></div>
      <div className="controls"><Slider id="dub-n" label="blokken per kant" value={n} min={1} max={16} step={1} onChange={setN} show={`${n}`} /></div>
      <Seg options={[{ v: 'hoek', label: 'Hoogte in de achterste hoek' }, { v: 'midden', label: 'Hoogte in het midden' }]} value={mid} onChange={setMid} />
    </Frame>
  );
}

// ---------- vectorvelden ----------

type Field = { label: string; v: (x: number, y: number) => P2; tex: string; div: number; rot: number };
const FIELDS: Record<string, Field> = {
  bron: { label: 'Bron', v: (x, y) => [x, y], tex: '(x; y)', div: 2, rot: 0 },
  put: { label: 'Put', v: (x, y) => [-x, -y], tex: '(−x; −y)', div: -2, rot: 0 },
  kolk: { label: 'Draaikolk', v: (x, y) => [-y, x], tex: '(−y; x)', div: 0, rot: 2 },
  rivier: { label: 'Rivier', v: () => [1, 0], tex: '(1; 0)', div: 0, rot: 0 },
  schuif: { label: 'Schuivende lagen', v: (_, y) => [y, 0], tex: '(y; 0)', div: 0, rot: -1 },
};
const spread = (i: number): P2 => [((i * 0.754877666) % 1) * 4 - 2, ((i * 0.569840291) % 1) * 4 - 2];
const PARTS = 70;

/** Een stroming met pijlen en meedrijvende deeltjes, plus een schoepenrad om de rotatie te zien. */
export function VectorField({ field0 = 'bron' }: { field0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [key, setKey] = useState(field0 in FIELDS ? field0 : 'bron');
  const [run, setRun] = useState(!reduceMotion());
  const [p, setP] = useState<P2>([0.8, 0.8]);
  const [st, setSt] = useState(() => ({ tick: PARTS, ang: 0, pts: Array.from({ length: PARTS }, (_, i) => ({ q: spread(i), age: (i * 7) % 60 })) }));
  const F = FIELDS[key], S = Math.min(w, 320);
  const sx = scale([-2, 2], [6, S - 6]), sy = scale([-2, 2], [S - 6, 6]);
  const drag = useDrag(svg, (x, y) => setP([clamp(sx.inv(x), -1.8, 1.8), clamp(sy.inv(y), -1.8, 1.8)]));
  useInterval(() => setSt((s) => {
    let tick = s.tick; const dt = 0.02;
    const pts = s.pts.map(({ q, age }) => { const [u, v] = F.v(q[0], q[1]); const n: P2 = [q[0] + u * dt, q[1] + v * dt]; if (age > 60 || Math.abs(n[0]) > 2 || Math.abs(n[1]) > 2) return { q: spread(++tick), age: 0 }; return { q: n, age: age + 1 }; });
    return { tick, ang: s.ang + (F.rot / 2) * dt * 57.3, pts };
  }), run ? 40 : null);
  const arrows: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = -1.78 + i * 0.445, y = -1.78 + j * 0.445, [u, v] = F.v(x, y); arrows.push(<Arrow key={`${i}-${j}`} x={sx(x) - u * 5} y={sy(y) + v * 5} dx={u * 11} dy={-v * 11} color="var(--ink-3)" w={1.6} />); }
  return (
    <Frame caption="Elke pijl is de stroming op die plek. De blauwe stipjes drijven mee. Het rode schoepenrad draait alleen als het water eromheen een draai geeft. Sleep het rad.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={S} height={S} role="img" aria-label={`Vectorveld: ${F.label}`}>
          <rect x={6} y={6} width={S - 12} height={S - 12} fill="var(--paper-2)" />
          {arrows}
          {st.pts.map((o, i) => <circle key={i} cx={sx(o.q[0])} cy={sy(o.q[1])} r={3} fill="var(--blue)" opacity={Math.min(1, o.age / 8, (62 - o.age) / 8)} />)}
          <g transform={`translate(${sx(p[0])} ${sy(p[1])}) rotate(${-st.ang})`}><circle r={18} fill="var(--red)" fillOpacity={0.15} stroke="var(--red)" strokeWidth={2} />{[0, 45, 90, 135].map((d) => <line key={d} x1={-16} x2={16} y1={0} y2={0} stroke="var(--red)" strokeWidth={d === 0 ? 5 : 2.5} transform={`rotate(${d})`} />)}</g>
          <circle cx={sx(p[0])} cy={sy(p[1])} r={26} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout"><span>F = <b>{F.tex}</b></span><span>divergentie <b className="r">{nl(F.div, 0)}</b></span><span>rotatie <b className="bl">{nl(F.rot, 0)}</b></span></div>
      <div className="seg"><button aria-pressed={run} onClick={() => setRun((r) => !r)}>{run ? 'Zet stil' : 'Laat stromen'}</button></div>
      <Seg options={Object.entries(FIELDS).map(([v, o]) => ({ v, label: o.label }))} value={key} onChange={setKey} />
    </Frame>
  );
}
