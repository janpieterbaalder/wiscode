import { useMemo, useRef, useState } from 'react';
import { Axes, Frame, Seg, Slider, fnPath, reduceMotion, scale, useDrag, useInterval, useWidth } from './kit';

// Figuren voor de cursus Optimalisatie.

const nl = (v: number, d = 1) => {
  const r = Math.abs(v) < 0.5 * 10 ** -d ? 0 : v;
  return (Math.abs(r - Math.round(r)) < 1e-9 ? String(Math.round(r)) : r.toFixed(d)).replace('.', ',').replace('-', '−');
};
type P2 = [number, number];
/** Grens a·x + b·y ≤ c. */
type Con = { a: number; b: number; c: number; label: string; unit: string };
const BAKERY: Con[] = [
  { a: 2, b: 1, c: 14, label: 'meel', unit: 'kg' },
  { a: 1, b: 2, c: 16, label: 'oven', unit: 'uur' },
  { a: 0, b: 1, c: 7, label: 'boter', unit: 'kg' },
];
const COL = ['var(--warn)', 'var(--red)', 'var(--ok)'];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Het toegestane gebied: een groot vierkant waar elke grens een stuk afsnijdt. */
function region(cons: Con[], big = 60): P2[] {
  let poly: P2[] = [[0, 0], [big, 0], [big, big], [0, big]];
  for (const { a, b, c } of cons) {
    const out: P2[] = [];
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], u = c - a * p[0] - b * p[1], v = c - a * q[0] - b * q[1];
      if (u >= -1e-9) out.push(p);
      if ((u > 1e-9 && v < -1e-9) || (u < -1e-9 && v > 1e-9)) { const t = u / (u - v); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
    });
    poly = out;
  }
  return poly.filter((p, i) => Math.hypot(p[0] - poly[(i + 1) % poly.length][0], p[1] - poly[(i + 1) % poly.length][1]) > 1e-7 || poly.length === 1);
}
const best = (poly: P2[], p: number, q: number) => poly.reduce((m, v) => (p * v[0] + q * v[1] > p * m[0] + q * m[1] + 1e-9 ? v : m), poly[0]);
const pathOf = (poly: P2[], sx: (v: number) => number, sy: (v: number) => number) => (poly.length ? `M${poly.map((p) => `${sx(p[0]).toFixed(1)} ${sy(p[1]).toFixed(1)}`).join('L')}Z` : '');
/** Uiteinden van a·x + b·y = c binnen het venster. */
function segment(a: number, b: number, c: number, X: number, Y: number): [P2, P2] | null {
  const pts: P2[] = [];
  const add = (x: number, y: number) => { if (x >= -1e-9 && x <= X + 1e-9 && y >= -1e-9 && y <= Y + 1e-9 && !pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < 1e-6)) pts.push([x, y]); };
  if (b) { add(0, c / b); add(X, (c - a * X) / b); }
  if (a) { add(c / a, 0); add((c - b * Y) / a, Y); }
  return pts.length >= 2 ? [pts[0], pts[1]] : null;
}

// ---------- lineair programmeren ----------

type LpMode = 'plan' | 'lijn' | 'prijs';

/** De bakker: een plan slepen, de winstlijn schuiven of de prijs veranderen. */
export function LinearProgram({ mode0 = 'plan' }: { mode0?: LpMode }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [mode, setMode] = useState<LpMode>(mode0);
  const [p, setP] = useState<P2>([3, 3]);
  const [level, setLevel] = useState(20);
  const [price, setPrice] = useState(4);
  const X = 10, Y = 9, W = Math.min(w, 340), H = Math.round(W * 0.86);
  const sx = scale([0, X], [26, W - 8]), sy = scale([0, Y], [H - 24, 8]);
  const drag = useDrag(svg, (x, y) => setP([Math.round(clamp(sx.inv(x), 0, X) * 2) / 2, Math.round(clamp(sy.inv(y), 0, Y) * 2) / 2]));
  const poly = useMemo(() => region(BAKERY), []);
  const use = BAKERY.map((c) => c.a * p[0] + c.b * p[1]), ok = BAKERY.every((c, i) => use[i] <= c.c + 1e-9);
  const c0 = mode === 'prijs' ? price : 4, top = best(poly, c0, 5), max = c0 * top[0] + 5 * top[1];
  const ties = poly.filter((v) => Math.abs(c0 * v[0] + 5 * v[1] - max) < 1e-9);
  const lv = mode === 'prijs' ? max : level, line = mode === 'plan' ? null : segment(c0, 5, lv, X, Y);
  const state = level < max - 1e-9 ? 'kan, en het kan nog beter' : level > max + 1e-9 ? 'kan niet: de lijn mist het gebied' : 'de hoogste winst die kan';
  return (
    <Frame caption={mode === 'plan' ? 'Elk punt is een plan. In het blauwe gebied is er van alles genoeg. Sleep de stip.' : mode === 'lijn' ? 'Alle plannen op de dikke lijn leveren evenveel winst op. Schuif de lijn zo ver mogelijk omhoog.' : 'Verander de winst op een bak brood. De dikke lijn kantelt, en soms springt het beste plan naar een andere hoek.'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={H} role="img" aria-label="Toegestaan gebied van de bakker">
          <Axes sx={sx} sy={sy} xStep={2} yStep={2} />
          <path d={pathOf(poly, sx, sy)} fill="var(--blue)" fillOpacity={0.2} />
          {BAKERY.map((c, i) => { const s = segment(c.a, c.b, c.c, X, Y); return s && <line key={i} x1={sx(s[0][0])} y1={sy(s[0][1])} x2={sx(s[1][0])} y2={sy(s[1][1])} stroke={COL[i]} strokeWidth={2} strokeDasharray={i === 0 ? undefined : i === 1 ? '7 4' : '2 4'} />; })}
          <text x={sx(3.2)} y={sy(8.25)} fontSize={13} style={{ fill: COL[0], fontWeight: 700 }}>meel</text>
          <text x={sx(9.95)} y={sy(4.05)} fontSize={13} style={{ fill: COL[1], fontWeight: 700 }} textAnchor="end">oven</text>
          <text x={sx(9.95)} y={sy(7.25)} fontSize={13} style={{ fill: COL[2], fontWeight: 700 }} textAnchor="end">boter</text>
          <text x={W - 8} y={sy(0) - 6} fontSize={12} fill="var(--ink-2)" textAnchor="end">brood →</text>
          <text x={sx(0) + 6} y={16} fontSize={12} fill="var(--ink-2)">↑ taartjes</text>
          {line && <line x1={sx(line[0][0])} y1={sy(line[0][1])} x2={sx(line[1][0])} y2={sy(line[1][1])} stroke="var(--ink)" strokeWidth={3.5} />}
          {mode === 'prijs' && ties.map((v, i) => <circle key={i} cx={sx(v[0])} cy={sy(v[1])} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />)}
          {mode === 'lijn' && Math.abs(level - max) < 1e-9 && <circle cx={sx(top[0])} cy={sy(top[1])} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />}
          {mode === 'plan' && <><circle cx={sx(p[0])} cy={sy(p[1])} r={9} className="handle r" /><circle cx={sx(p[0])} cy={sy(p[1])} r={24} className="hit" {...drag('p')} /></>}
        </svg>
      </div>
      {mode === 'plan' && <div className="readout" aria-live="polite"><span><b>{nl(p[0])}</b> brood, <b>{nl(p[1])}</b> taartjes</span>{BAKERY.map((c, i) => <span key={i}>{c.label} <b className={use[i] > c.c ? 'r' : ''}>{nl(use[i])}</b> van {c.c}</span>)}<span>{ok ? <>winst <b className="bl">{nl(4 * p[0] + 5 * p[1])} euro</b></> : <b className="r">kan niet</b>}</span></div>}
      {mode === 'lijn' && <><div className="readout" aria-live="polite"><span>4x + 5y = <b>{level}</b></span><span><b className={level > max ? 'r' : 'bl'}>{state}</b></span></div><div className="controls"><Slider id="lp-winst" label="winst" value={level} min={0} max={60} step={1} onChange={setLevel} show={`${level} euro`} /></div></>}
      {mode === 'prijs' && <><div className="readout" aria-live="polite"><span>beste plan <b className="r">{ties.map((v) => `(${nl(v[0])}; ${nl(v[1])})`).join(' en ')}</b></span><span>winst <b>{nl(max)} euro</b></span>{ties.length > 1 && <span>alles ertussen is even goed</span>}</div><div className="controls"><Slider id="lp-prijs" label="winst per bak brood" value={price} min={0} max={14} step={0.5} onChange={setPrice} show={`${nl(price)} euro`} /></div></>}
      <Seg options={[{ v: 'plan', label: 'Plan' }, { v: 'lijn', label: 'Winstlijn' }, { v: 'prijs', label: 'Andere prijs' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- simplex ----------

const MANY: P2[] = [[0, 0], [5, 0], [7.5, 0.8], [9, 2.4], [9.6, 4.4], [9.2, 6.2], [8, 7.6], [6, 8.4], [3.4, 8.7], [0, 8.2]];

/** Loop van hoekpunt naar hoekpunt, zolang een buur beter is. */
export function SimplexWalk({ shape0 = 'bakker' }: { shape0?: 'bakker' | 'veel' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [shape, setShape] = useState(shape0);
  const [walk, setWalk] = useState<number[]>([0]);
  const poly = useMemo(() => (shape === 'bakker' ? region(BAKERY) : MANY), [shape]);
  const X = 10.4, Y = 9.2, W = Math.min(w, 340), H = Math.round(W * 0.84), sx = scale([0, X], [26, W - 8]), sy = scale([0, Y], [H - 24, 8]);
  const val = (p: P2) => 4 * p[0] + 5 * p[1], n = poly.length, at = walk[walk.length - 1], here = poly[at], v0 = val(here);
  const nb = [(at + 1) % n, (at + n - 1) % n], up = nb.filter((i) => val(poly[i]) > v0 + 1e-9);
  const line = segment(4, 5, v0, X, Y), name = (p: P2) => `(${nl(p[0])}; ${nl(p[1])})`;
  return (
    <Frame caption="Je staat op de rode hoek. Kijk alleen naar je twee buren en stap naar een betere. De dunne lijn is de winstlijn door jouw hoek.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Wandeling langs hoekpunten">
          <Axes sx={sx} sy={sy} xStep={2} yStep={2} />
          <path d={pathOf(poly, sx, sy)} fill="var(--blue)" fillOpacity={0.2} stroke="var(--blue)" strokeWidth={2} />
          {line && v0 > 0 && <line x1={sx(line[0][0])} y1={sy(line[0][1])} x2={sx(line[1][0])} y2={sy(line[1][1])} stroke="var(--ink)" strokeWidth={1.5} />}
          <path d={walk.map((i, k) => `${k ? 'L' : 'M'}${sx(poly[i][0]).toFixed(1)} ${sy(poly[i][1]).toFixed(1)}`).join('')} fill="none" stroke="var(--red)" strokeWidth={4} />
          {poly.map((p, i) => <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={i === at ? 9 : 5} fill={i === at ? 'var(--red)' : nb.includes(i) ? 'var(--blue)' : 'var(--ink-3)'} stroke="var(--paper)" strokeWidth={2} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>hoek <b className="r">{name(here)}</b></span><span>winst <b className="r">{nl(v0)}</b></span><span>stappen <b>{walk.length - 1}</b></span>{up.length === 0 && <span><b className="bl">geen buur is beter: dit is het maximum</b></span>}</div>
      <div className="seg">{nb.map((i) => <button key={i} onClick={() => setWalk((k) => [...k, i])}>naar {name(poly[i])}: winst {nl(val(poly[i]))}</button>)}<button onClick={() => setWalk([0])}>Opnieuw</button></div>
      <Seg options={[{ v: 'bakker', label: 'Bakker' }, { v: 'veel', label: 'Meer hoeken' }]} value={shape} onChange={(s) => { setShape(s); setWalk([0]); }} />
    </Frame>
  );
}

// ---------- schaduwprijs ----------

/** De hoogste winst als functie van één voorraad: de helling is de schaduwprijs. */
export function ShadowPrice({ res0 = 0 }: { res0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [res, setRes] = useState(res0);
  const [stock, setStock] = useState([14, 16, 7]);
  const maxStock = [36, 24, 12][res], W = Math.min(w, 340), S = Math.min(W, 250), off = (W - S) / 2, gh = 130;
  const solve = (r: number, v: number) => { const c = BAKERY.map((o, i) => ({ ...o, c: i === r ? v : [14, 16, 7][i] })); const poly = region(c); const t = best(poly, 4, 5); return { poly, t, win: 4 * t[0] + 5 * t[1], cons: c }; };
  const v = stock[res], cur = solve(res, v), slope = (solve(res, v + 1e-4).win - cur.win) / 1e-4;
  const X = 10, Y = 9, sx = scale([0, X], [off + 22, off + S - 4]), sy = scale([0, Y], [S * 0.86 - 20, 6]);
  const top = S * 0.86 + 16, gx = scale([0, maxStock], [30, W - 10]), gy = scale([0, 70], [top + gh, top]);
  const curve = useMemo(() => Array.from({ length: 145 }, (_, i) => { const s = (maxStock * i) / 144; return [s, solve(res, s).win] as P2; }), [res]); // eslint-disable-line react-hooks/exhaustive-deps
  const b = BAKERY[res], len = maxStock * 0.12;
  return (
    <Frame caption={`Boven het gebied, onder de hoogste winst bij elke voorraad ${b.label}. Hoe steil die lijn is, vertelt wat één ${b.unit} erbij waard is.`}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={top + gh + 22} role="img" aria-label={`Winst als functie van ${b.label}`}>
          <Axes sx={sx} sy={sy} xStep={2} yStep={2} />
          <path d={pathOf(cur.poly.map((p) => [Math.min(p[0], X), Math.min(p[1], Y)] as P2), sx, sy)} fill="var(--blue)" fillOpacity={0.22} />
          {cur.cons.map((c, i) => { const s = segment(c.a, c.b, c.c, X, Y); return s && <line key={i} x1={sx(s[0][0])} y1={sy(s[0][1])} x2={sx(s[1][0])} y2={sy(s[1][1])} stroke={i === res ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={i === res ? 3 : 1.5} />; })}
          {cur.t[0] <= X && <circle cx={sx(cur.t[0])} cy={sy(cur.t[1])} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />}
          <Axes sx={gx} sy={gy} xStep={res === 2 ? 2 : 6} yStep={20} />
          <path d={curve.map((p, i) => `${i ? 'L' : 'M'}${gx(p[0]).toFixed(1)} ${gy(p[1]).toFixed(1)}`).join('')} fill="none" stroke="var(--blue)" strokeWidth={3} />
          <line x1={gx(v)} y1={gy(cur.win)} x2={gx(v + len)} y2={gy(cur.win + slope * len)} stroke="var(--red)" strokeWidth={3} strokeDasharray="5 4" />
          <circle cx={gx(v)} cy={gy(cur.win)} r={6} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>beste plan ({nl(cur.t[0])}; {nl(cur.t[1])})</span><span>winst <b>{nl(cur.win)}</b></span><span>één {b.unit} {b.label} erbij: <b className="r">{slope > 0.01 ? '+' : ''}{nl(slope)} euro</b></span></div>
      <div className="controls"><Slider id="sch-v" label={`voorraad ${b.label}`} value={v} min={0} max={maxStock} step={0.5} onChange={(x) => setStock((s) => s.map((o, i) => (i === res ? x : o)))} show={`${nl(v)} ${b.unit}`} /></div>
      <Seg options={BAKERY.map((c, i) => ({ v: i, label: `${c.label[0].toUpperCase()}${c.label.slice(1)}` }))} value={res} onChange={(r) => { setRes(r); setStock([14, 16, 7]); }} />
    </Frame>
  );
}

// ---------- convex ----------

const CURVES = {
  kom: { label: 'Kom', f: (x: number) => 0.3 * x * x + 0.5, d: (x: number) => 0.6 * x },
  berg: { label: 'Gebergte', f: (x: number) => 0.07 * x * x + 1.3 * Math.sin(1.6 * x + 3.3) + 2.4, d: (x: number) => 0.14 * x + 1.3 * 1.6 * Math.cos(1.6 * x + 3.3) },
};
const STARTS = Array.from({ length: 12 }, (_, i) => -4.7 + (9.4 * i) / 11);

/** Convex of niet: span een koorde, of laat ballen naar beneden rollen. */
export function Valleys({ mode0 = 'koorde', f0 = 'kom' }: { mode0?: 'koorde' | 'rollen'; f0?: 'kom' | 'berg' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [mode, setMode] = useState(mode0);
  const [k, setK] = useState(f0);
  const [ends, setEnds] = useState<P2>([-3.6, 3]);
  const [balls, setBalls] = useState(STARTS);
  const [run, setRun] = useState(false);
  const { f, d } = CURVES[k], W = Math.min(w, 460), H = 230, sx = scale([-5, 5], [10, W - 10]), sy = scale([0, 8.4], [H - 12, 10]);
  const drag = useDrag(svg, (x, _y, id) => setEnds((e) => { const v = clamp(sx.inv(x), -5, 5); return id === 'a' ? [v, e[1]] : [e[0], v]; }));
  const step = (b: number[]) => b.map((x) => clamp(x - 0.06 * d(x), -5, 5));
  const still = (b: number[]) => b.every((x) => Math.abs(d(x)) < 0.02);
  useInterval(() => { const next = step(balls); setBalls(next); if (still(next)) setRun(false); }, run ? 40 : null);
  const roll = () => { if (reduceMotion()) { let b = balls; for (let i = 0; i < 900 && !still(b); i++) b = step(b); setBalls(b); } else setRun(true); };
  const low = useMemo(() => { let m = -5; for (let x = -5; x <= 5; x += 0.002) if (f(x) < f(m)) m = x; return m; }, [f]);
  const [a, b] = ends[0] < ends[1] ? ends : [ends[1], ends[0]];
  const chord = (x: number) => f(a) + ((f(b) - f(a)) * (x - a)) / Math.max(1e-9, b - a);
  let above = true; for (let i = 1; i < 120; i++) { const x = a + ((b - a) * i) / 120; if (f(x) > chord(x) + 1e-6) above = false; }
  const done = still(balls), spots = done ? new Set(balls.map((x) => x.toFixed(1))).size : 0, hit = balls.filter((x) => Math.abs(x - low) < 0.1).length;
  const reset = () => { setRun(false); setBalls(STARTS); };
  return (
    <Frame caption={mode === 'koorde' ? 'Sleep de twee stippen langs de grafiek. Ligt het touw ertussen overal boven de grafiek, waar je de stippen ook zet? Dan is de functie convex.' : 'Twaalf ballen rollen elk naar beneden tot ze stilliggen. Vinden ze het diepste punt?'}>
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={H} role="img" aria-label={`Grafiek: ${CURVES[k].label}`}>
          <path d={fnPath(f, sx, sy)} fill="none" stroke="var(--blue)" strokeWidth={3} />
          {mode === 'koorde' ? <>
            <line x1={sx(a)} y1={sy(f(a))} x2={sx(b)} y2={sy(f(b))} stroke={above ? 'var(--ok)' : 'var(--red)'} strokeWidth={3} />
            {(['a', 'b'] as const).map((id, i) => <g key={id}><circle cx={sx(ends[i])} cy={sy(f(ends[i]))} r={9} className="handle r" /><circle cx={sx(ends[i])} cy={sy(f(ends[i]))} r={24} className="hit" {...drag(id)} /></g>)}
          </> : <>
            <line x1={sx(low)} x2={sx(low)} y1={sy(f(low)) + 4} y2={H - 4} stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="3 4" />
            {balls.map((x, i) => <circle key={i} cx={sx(x)} cy={sy(f(x)) - 6} r={6} fill={done && Math.abs(x - low) < 0.1 ? 'var(--ok)' : 'var(--red)'} stroke="var(--paper)" strokeWidth={1.5} />)}
          </>}
        </svg>
      </div>
      <div className="readout" aria-live="polite">{mode === 'koorde' ? <span>het touw ligt <b className={above ? 'bl' : 'r'}>{above ? 'overal boven de grafiek' : 'ergens onder de grafiek'}</b></span> : done ? <><span>eindplekken <b>{spots}</b></span><span>op het diepste punt <b className="r">{hit} van 12</b></span></> : <span>12 ballen op 12 startplekken</span>}</div>
      {mode === 'rollen' && <div className="seg"><button onClick={roll} disabled={run || done}>Laat rollen</button><button onClick={reset}>Terug naar start</button></div>}
      <Seg options={[{ v: 'koorde', label: 'Touw spannen' }, { v: 'rollen', label: 'Ballen' }]} value={mode} onChange={setMode} />
      <Seg options={[{ v: 'kom', label: 'Kom' }, { v: 'berg', label: 'Gebergte' }]} value={k} onChange={(v) => { setK(v); reset(); }} />
    </Frame>
  );
}

// ---------- gehele keuzes ----------

const MACH: Con[] = [{ a: 2, b: 1, c: 11, label: 'mensen', unit: '' }, { a: 4, b: 7, c: 35, label: 'geld', unit: '' }];

/** Machines kopen: het beste plan met komma, afgerond, en het beste hele plan. */
export function IntegerGrid() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [p, setP] = useState<P2>([1, 1]);
  const [show, setShow] = useState<'zelf' | 'komma' | 'heel'>('zelf');
  const X = 8, Y = 6, W = Math.min(w, 340), H = Math.round(W * 0.8), sx = scale([0, X], [26, W - 12]), sy = scale([0, Y], [H - 24, 12]);
  const drag = useDrag(svg, (x, y) => { setShow('zelf'); setP([Math.round(clamp(sx.inv(x), 0, X)), Math.round(clamp(sy.inv(y), 0, Y))]); });
  const poly = useMemo(() => region(MACH), []);
  const at: P2 = show === 'komma' ? [4.2, 2.6] : show === 'heel' ? [0, 5] : p;
  const use = MACH.map((c) => c.a * at[0] + c.b * at[1]), fits = MACH.every((c, i) => use[i] <= c.c + 1e-9);
  const dots: P2[] = []; for (let i = 0; i <= X; i++) for (let j = 0; j <= Y; j++) dots.push([i, j]);
  const line = segment(3, 5, 3 * at[0] + 5 * at[1], X, Y);
  return (
    <Frame caption="Naar rechts het aantal handmachines, omhoog het aantal automaten. Alleen de blauwe stippen zijn echte plannen die passen. Sleep de rode stip en zoek de hoogste productie.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={H} role="img" aria-label="Rooster met hele plannen">
          <Axes sx={sx} sy={sy} xStep={1} yStep={1} />
          <path d={pathOf(poly, sx, sy)} fill="var(--blue)" fillOpacity={0.18} stroke="var(--blue)" strokeWidth={1.5} />
          {line && <line x1={sx(line[0][0])} y1={sy(line[0][1])} x2={sx(line[1][0])} y2={sy(line[1][1])} stroke="var(--ink)" strokeWidth={2} />}
          {dots.map(([i, j]) => { const ok = MACH.every((c) => c.a * i + c.b * j <= c.c); return <circle key={`${i}-${j}`} cx={sx(i)} cy={sy(j)} r={ok ? 4.5 : 2.5} fill={ok ? 'var(--blue)' : 'var(--ink-3)'} />; })}
          <circle cx={sx(at[0])} cy={sy(at[1])} r={9} className="handle r" /><circle cx={sx(at[0])} cy={sy(at[1])} r={24} className="hit" {...drag('p')} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>({nl(at[0])}; {nl(at[1])})</span><span>mensen <b className={use[0] > 11 ? 'r' : ''}>{nl(use[0])}</b> van 11</span><span>geld <b className={use[1] > 35 + 1e-9 ? 'r' : ''}>{nl(use[1])}</b> van 35</span><span>{fits ? <>productie <b className="bl">{nl(3 * at[0] + 5 * at[1])}</b></> : <b className="r">past niet</b>}</span></div>
      <Seg options={[{ v: 'zelf', label: 'Zelf zoeken' }, { v: 'komma', label: 'Beste met komma' }, { v: 'heel', label: 'Beste hele plan' }]} value={show} onChange={setShow} />
    </Frame>
  );
}

// ---------- rugzak ----------

const ITEMS = [{ n: 'Tent', g: 6, v: 30 }, { n: 'Slaapzak', g: 5, v: 24 }, { n: 'Kookset', g: 5, v: 22 }, { n: 'Boek', g: 3, v: 9 }, { n: 'Lamp', g: 1, v: 2 }];

/** Kies wat er mee mag: hoogstens 10 kilo. */
export function Knapsack() {
  const [on, setOn] = useState([false, false, false, false, false]);
  const g = ITEMS.reduce((s, o, i) => s + (on[i] ? o.g : 0), 0), v = ITEMS.reduce((s, o, i) => s + (on[i] ? o.v : 0), 0);
  return (
    <Frame caption="Tik op spullen om ze in te pakken. De rugzak houdt 10 kilo. Hoeveel punten haal je?">
      <div style={{ display: 'grid', gap: 6 }}>
        {ITEMS.map((o, i) => <button key={o.n} aria-pressed={on[i]} onClick={() => setOn((s) => s.map((x, k) => (k === i ? !x : x)))} style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1.2fr', alignItems: 'center', gap: 8, minHeight: 44, padding: '6px 12px', textAlign: 'left', borderRadius: 10, border: `2px solid ${on[i] ? 'var(--blue)' : 'var(--line)'}`, background: on[i] ? 'color-mix(in srgb, var(--blue) 22%, var(--paper))' : 'var(--paper)', color: 'var(--ink)' }}><b>{o.n}</b><span>{o.g} kg</span><span>{o.v} punten</span></button>)}
      </div>
      <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 3, marginTop: 10 }}>{Array.from({ length: 10 }, (_, i) => <div key={i} style={{ height: 14, borderRadius: 3, background: i < g ? (g > 10 ? 'var(--red)' : 'var(--blue)') : 'var(--paper-3)' }} />)}</div>
      <div className="readout" aria-live="polite"><span>gewicht <b className={g > 10 ? 'r' : ''}>{g}</b> van 10 kg</span><span>{g > 10 ? <b className="r">te zwaar</b> : <>punten <b className="bl">{v}</b></>}</span>{v === 46 && g <= 10 && <span><b className="bl">beter kan niet</b></span>}</div>
      <div className="seg"><button onClick={() => setOn([true, false, false, true, true])}>Gretig: meeste punten per kilo eerst</button><button onClick={() => setOn([false, false, false, false, false])}>Leeg</button></div>
    </Frame>
  );
}

// ---------- rondreis ----------

const CITIES: P2[] = [[0.75, 0.8], [0.25, 0.87], [0.27, 0.67], [0.4, 0.85], [0.69, 0.48], [0.16, 0.29], [0.78, 0.34], [0.24, 0.48], [0.84, 0.58], [0.6, 0.7], [0.44, 0.09], [0.62, 0.1], [0.53, 0.41]];
/** Met dynamisch programmeren bepaald (Held-Karp). */
const SHORTEST = 2.84615877602342;
const dist = (a: number, b: number) => Math.hypot(CITIES[a][0] - CITIES[b][0], CITIES[a][1] - CITIES[b][1]);
const tourLen = (r: number[]) => r.reduce((s, c, i) => s + dist(c, r[(i + 1) % r.length]), 0);
const flip = (r: number[], i: number, j: number) => [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)];
const greedy = () => { const r = [0], left = new Set(CITIES.map((_, i) => i).slice(1)); while (left.size) { let k = -1; for (const c of left) if (k < 0 || dist(r[r.length - 1], c) < dist(r[r.length - 1], k)) k = c; r.push(k); left.delete(k); } return r; };
const firstBetter = (r: number[]) => { const L = tourLen(r); for (let i = 0; i < r.length - 1; i++) for (let j = i + 1; j < r.length; j++) { const q = flip(r, i, j); if (tourLen(q) < L - 1e-9) return q; } return null; };
const shuffled = () => { const r = CITIES.map((_, i) => i); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
type Tour = { r: number[]; best: number[]; T: number; job: 'niets' | 'knopen' | 'gloeien'; msg: string };

/** Een kortste rondreis zoeken: gretig, stukken omdraaien, of uitgloeien. */
export function RoundTrip({ start0 = 'willekeurig' }: { start0?: 'willekeurig' | 'gretig' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [s, setS] = useState<Tour>(() => { const r = start0 === 'gretig' ? greedy() : [0, 7, 3, 11, 5, 1, 9, 2, 12, 6, 4, 10, 8]; return { r, best: r, T: 0, job: 'niets', msg: '' }; });
  const S = Math.min(w, 320), sx = scale([0, 1], [8, S - 8]), sy = scale([0, 1], [S - 8, 8]);
  const step = (o: Tour): Tour => {
    if (o.job === 'knopen') { const q = firstBetter(o.r); return q ? { ...o, r: q, best: tourLen(q) < tourLen(o.best) ? q : o.best } : { ...o, job: 'niets', msg: 'omdraaien helpt niet meer' }; }
    if (o.job === 'gloeien') {
      let r = o.r, b = o.best;
      for (let k = 0; k < 60; k++) { let i = Math.floor(Math.random() * r.length), j = Math.floor(Math.random() * r.length); if (i > j) [i, j] = [j, i]; if (i === j) continue; const q = flip(r, i, j), d = tourLen(q) - tourLen(r); if (d < 0 || Math.random() < Math.exp(-d / o.T)) r = q; if (tourLen(r) < tourLen(b)) b = r; }
      const T = o.T * 0.965;
      return T < 0.004 ? { ...o, r: b, best: b, T: 0, job: 'niets', msg: 'afgekoeld' } : { ...o, r, best: b, T };
    }
    return o;
  };
  useInterval(() => setS(step), s.job === 'niets' ? null : s.job === 'knopen' ? 350 : 45);
  const go = (job: Tour['job']) => setS((o) => { let n: Tour = { ...o, job, T: job === 'gloeien' ? 0.4 : 0, best: o.r, msg: '' }; if (reduceMotion()) for (let i = 0; i < 400 && n.job !== 'niets'; i++) n = step(n); return n; });
  const put = (r: number[], msg: string) => setS({ r, best: r, T: 0, job: 'niets', msg });
  const L = tourLen(s.r) * 100, opt = L < SHORTEST * 100 + 0.01;
  return (
    <Frame caption="Dertien adressen en één rondrit. De eerste knoppen maken een begin, de laatste twee verbeteren de route die er ligt.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={S} role="img" aria-label="Rondrit langs dertien adressen">
          <rect x={1} y={1} width={S - 2} height={S - 2} rx={10} fill="var(--paper-2)" />
          <path d={pathOf(s.r.map((c) => CITIES[c]), sx, sy)} fill={opt ? 'color-mix(in srgb, var(--ok) 14%, transparent)' : 'none'} stroke={opt ? 'var(--ok)' : 'var(--blue)'} strokeWidth={3} strokeLinejoin="round" />
          {CITIES.map((c, i) => <circle key={i} cx={sx(c[0])} cy={sy(c[1])} r={i === 0 ? 8 : 6} fill={i === 0 ? 'var(--red)' : 'var(--ink)'} stroke="var(--paper)" strokeWidth={2} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>lengte <b className={opt ? 'bl' : 'r'}>{Math.round(L)}</b> km</span><span>kortste <b>{Math.round(SHORTEST * 100)}</b> km</span>{s.job === 'gloeien' && <span>temperatuur <b className="r">{Math.round(s.T * 100)}</b></span>}{opt ? <span><b className="bl">de kortste route</b></span> : s.msg && <span>{s.msg}</span>}</div>
      <div className="seg"><button onClick={() => put(shuffled(), '')}>Willekeurig</button><button onClick={() => put(greedy(), 'steeds het dichtstbijzijnde')}>Gretig</button><button disabled={s.job !== 'niets'} onClick={() => go('knopen')}>Stukken omdraaien</button><button disabled={s.job !== 'niets'} onClick={() => go('gloeien')}>Uitgloeien</button></div>
    </Frame>
  );
}
