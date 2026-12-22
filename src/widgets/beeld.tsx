import { useEffect, useMemo, useRef, useState } from 'react';
import { Axes, Frame, Seg, Slider, scale, useDrag, useWidth } from './kit';

// Figuren voor de cursus Computergraphics. Pixelkleuren zijn hier inhoud, geen thema: daarom vaste rgb-waarden.

const nl = (v: number, d = 2) => { const s = v.toFixed(d).replace('.', ',').replace('-', '−'); return /^−0,?0*$/.test(s) ? s.slice(1) : s; };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// ---------- een plaatje van getallen ----------

const ART: Record<string, string> = {
  hart: '0000000003300330333333333333333333333333033333300033330000033000',
  gezicht: '0033330003333330331331333333333331333313331111330333333000333300',
  bol: '0001110000222210012332110123321101222211001111100001110000000000',
};

/** Acht bij acht pixels: tik om het getal, en dus de tint, te veranderen. */
export function PixelArt() {
  const [px, setPx] = useState(() => [...ART.hart].map(Number));
  return (
    <Frame caption="Elk vakje is één getal: 0 is geen licht, 255 is vol licht. Tik op een vakje om het lichter te maken. Rechtsonder zie je het plaatje klein.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 2, maxWidth: 340, margin: '0 auto' }}>
        {px.map((v, i) => <button key={i} aria-label={`Rij ${Math.floor(i / 8)}, kolom ${i % 8}: ${v * 85}`} onClick={() => setPx((p) => p.map((q, j) => (j === i ? (q + 1) % 4 : q)))} style={{ aspectRatio: '1', padding: 0, border: '1px solid var(--line)', borderRadius: 3, background: `rgb(${v * 85} ${v * 85} ${v * 85})`, color: v < 2 ? 'rgb(255 255 255)' : 'rgb(0 0 0)', fontFamily: 'var(--mono)', fontSize: 11, cursor: 'pointer' }}>{v * 85}</button>)}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 10, marginTop: 10 }}>
        <div className="seg">{Object.keys(ART).map((k) => <button key={k} onClick={() => setPx([...ART[k]].map(Number))}>{k}</button>)}<button onClick={() => setPx(Array(64).fill(0))}>leeg</button></div>
        <div aria-hidden style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 4px)', flexShrink: 0 }}>{px.map((v, i) => <span key={i} style={{ width: 4, height: 4, background: `rgb(${v * 85} ${v * 85} ${v * 85})` }} />)}</div>
      </div>
    </Frame>
  );
}

/** Rood, groen en blauw licht mengen. */
export function RgbMixer() {
  const [c, setC] = useState([255, 128, 0]);
  const hex = '#' + c.map((v) => v.toString(16).padStart(2, '0').toUpperCase()).join('');
  const grey = Math.round(0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]);
  const set = (i: number) => (v: number) => setC((o) => o.map((q, j) => (j === i ? v : q)));
  return (
    <Frame caption="Boven: de kleur die je ziet. Eronder: de drie lampjes waar elke pixel uit bestaat.">
      <div style={{ height: 110, borderRadius: 12, background: `rgb(${c.join(' ')})`, border: '1px solid var(--line)' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginTop: 6 }}>{[0, 1, 2].map((i) => <div key={i} style={{ height: 40, borderRadius: 8, border: '1px solid var(--line)', background: `rgb(${[0, 1, 2].map((j) => (i === j ? c[i] : 0)).join(' ')})` }} />)}</div>
      <div className="readout" aria-live="polite"><span>code <b>{hex}</b></span><span>als grijstint <b>{grey}</b></span></div>
      <div className="controls"><Slider id="rgb-r" label="rood" value={c[0]} min={0} max={255} step={1} onChange={set(0)} show={String(c[0])} /><Slider id="rgb-g" label="groen" value={c[1]} min={0} max={255} step={1} onChange={set(1)} show={String(c[1])} /><Slider id="rgb-b" label="blauw" value={c[2]} min={0} max={255} step={1} onChange={set(2)} show={String(c[2])} /></div>
      <div className="seg">{([['geel', 255, 255, 0], ['wit', 255, 255, 255], ['paars', 128, 0, 128], ['grijs', 128, 128, 128]] as [string, number, number, number][]).map(([n, ...v]) => <button key={n} onClick={() => setC(v)}>{n}</button>)}</div>
    </Frame>
  );
}

// ---------- lijnen op een rooster ----------

type P2 = [number, number];
function bresenham([x0, y0]: P2, [x1, y1]: P2): P2[] {
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, out: P2[] = []; let e = dx + dy, x = x0, y = y0;
  for (;;) { out.push([x, y]); if (x === x1 && y === y1) return out; const e2 = 2 * e; if (e2 >= dy) { e += dy; x += sx; } if (e2 <= dx) { e += dx; y += sy; } }
}

/** Welke pixels horen bij een lijn? Sleep de eindpunten. */
export function PixelLine({ m0 = 'kolom', to = [12, 5] }: { m0?: 'kolom' | 'bres' | 'zacht'; to?: P2 }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [mode, setMode] = useState(m0);
  const [a, setA] = useState<P2>([1, 1]);
  const [b, setB] = useState<P2>(to);
  const C = 14, R = 10, W = Math.min(w, 460), s = (W - 20) / C, px = (v: number) => 20 + (v + 0.5) * s, py = (v: number) => 18 + (v + 0.5) * s;
  const drag = useDrag(svg, (x, y, id) => { const p: P2 = [clamp(Math.floor((x - 20) / s), 0, C - 1), clamp(Math.floor((y - 18) / s), 0, R - 1)]; (id === 'a' ? setA : setB)(p); });
  const cells = useMemo(() => {
    const out: [number, number, number][] = [];
    if (mode === 'bres') bresenham(a, b).forEach(([x, y]) => out.push([x, y, 1]));
    else if (mode === 'kolom') { const [l, r] = a[0] <= b[0] ? [a, b] : [b, a], m = r[0] === l[0] ? 0 : (r[1] - l[1]) / (r[0] - l[0]); for (let x = l[0]; x <= r[0]; x++) out.push([x, Math.round(l[1] + m * (x - l[0])), 1]); }
    else { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / L2, 0, 1), d = Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); if (d < 1) out.push([x, y, 1 - d]); } }
    return out;
  }, [mode, a, b]);
  const steep = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  return (
    <Frame caption="De dunne lijn is de echte lijn. De gekleurde vakjes zijn de pixels die aan gaan. Sleep de twee punten.">
      <div ref={ref}>
        <svg ref={svg} className="fig" width={W} height={R * s + 22} role="img" aria-label={`Lijn van ${a.join(', ')} naar ${b.join(', ')} met ${cells.length} pixels`} style={{ width: W }}>
          {Array.from({ length: C }, (_, x) => <text key={'x' + x} x={px(x)} y={12} textAnchor="middle" fontSize={10}>{x}</text>)}{Array.from({ length: R }, (_, y) => <text key={'y' + y} x={14} y={py(y) + 4} textAnchor="end" fontSize={10}>{y}</text>)}
          {Array.from({ length: C * R }, (_, i) => <rect key={i} x={20 + (i % C) * s} y={18 + Math.floor(i / C) * s} width={s} height={s} fill="var(--paper)" stroke="var(--line)" />)}
          {cells.map(([x, y, o]) => <rect key={`${x}-${y}`} x={20 + x * s + 1} y={18 + y * s + 1} width={s - 2} height={s - 2} fill="var(--red)" opacity={o} />)}
          <line x1={px(a[0])} y1={py(a[1])} x2={px(b[0])} y2={py(b[1])} stroke="var(--ink)" strokeWidth={1.8} />
          {([['a', a], ['b', b]] as [string, P2][]).map(([id, p]) => <g key={id}><circle className="handle" cx={px(p[0])} cy={py(p[1])} r={8} /><circle className="hit" cx={px(p[0])} cy={py(p[1])} r={24} fill="transparent" {...drag(id)} /></g>)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>van <b>({a.join(', ')})</b> naar <b>({b.join(', ')})</b></span><span>pixels <b className="r">{cells.length}</b></span>{mode === 'kolom' && steep && <span><b className="r">gaten</b> in de lijn</span>}</div>
      <Seg options={[{ v: 'kolom', label: 'Eén per kolom' }, { v: 'bres', label: 'Bresenham' }, { v: 'zacht', label: 'Zachte randen' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- schuiven, draaien, schalen ----------

const HOUSE: P2[] = [[0, 0], [2, 0], [2, 1.4], [1, 2.4], [0, 1.4]], DOOR: P2[] = [[0.3, 0], [0.8, 0], [0.8, 0.9], [0.3, 0.9]];
type M3 = number[][];
const mul = (A: M3, B: M3): M3 => A.map((r) => [0, 1, 2].map((j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));

/** Een huisje draaien, schalen en verschuiven, in twee volgordes. */
export function Transform2D({ o0 = 'dt' }: { o0?: 'dt' | 'td' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [deg, setDeg] = useState(30);
  const [k, setK] = useState(1);
  const [dx, setDx] = useState(3);
  const [order, setOrder] = useState(o0);
  const W = Math.min(w, 340), s = scale([-6, 6], [6, W - 6]), sy = scale([-6, 6], [W - 6, 6]), t = (deg * Math.PI) / 180;
  const R: M3 = [[k * Math.cos(t), -k * Math.sin(t), 0], [k * Math.sin(t), k * Math.cos(t), 0], [0, 0, 1]], T: M3 = [[1, 0, dx], [0, 1, 0], [0, 0, 1]], M = order === 'dt' ? mul(T, R) : mul(R, T);
  const path = (pts: P2[], A: M3) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${s(A[0][0] * x + A[0][1] * y + A[0][2]).toFixed(1)} ${sy(A[1][0] * x + A[1][1] * y + A[1][2]).toFixed(1)}`).join('') + 'Z', I: M3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  return (
    <Frame caption="Grijs is het huisje zoals het begon. Rood is het resultaat. Onder staat de ene matrix die alles tegelijk doet.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}>
        <svg className="fig" width={W} height={W} role="img" aria-label="Huisje voor en na de bewerkingen" style={{ width: W }}>
          <Axes sx={s} sy={sy} xStep={2} yStep={2} />
          <path d={path(HOUSE, I)} fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="4 3" />
          <path d={path(HOUSE, M)} fill="var(--red)" fillOpacity={0.25} stroke="var(--red)" strokeWidth={2.6} strokeLinejoin="round" /><path d={path(DOOR, M)} fill="var(--red)" />
          <circle cx={s(0)} cy={sy(0)} r={4} fill="var(--ink)" />
        </svg>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 62px)', rowGap: 2, padding: '6px 10px', borderLeft: '2px solid var(--ink)', borderRight: '2px solid var(--ink)', borderRadius: 8, fontFamily: 'var(--mono)', fontSize: 14, textAlign: 'right', marginTop: 8 }} aria-label="Matrix">{M.flat().map((v, i) => <span key={i} style={{ color: i === 2 || i === 5 ? 'var(--red)' : undefined }}>{nl(v)}</span>)}</div>
      </div>
      <Seg options={[{ v: 'dt', label: 'eerst draaien, dan schuiven' }, { v: 'td', label: 'eerst schuiven, dan draaien' }]} value={order} onChange={setOrder} />
      <div className="controls"><Slider id="tr-d" label="draaien" value={deg} min={0} max={360} step={5} onChange={setDeg} show={`${deg}°`} /><Slider id="tr-x" label="naar rechts schuiven" value={dx} min={-4} max={4} step={0.5} onChange={setDx} show={nl(dx, 1)} /><Slider id="tr-k" label="vergroten" value={k} min={-1.5} max={1.5} step={0.25} onChange={setK} show={`${nl(k)}×`} /></div>
    </Frame>
  );
}

// ---------- perspectief ----------

/** Zijaanzicht: oog, scherm en een boom, met de lijn van het oog naar de top. */
export function EyeLine() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [z, setZ] = useState(4);
  const [h, setH] = useState(3);
  const W = Math.min(w, 480), u = (W - 40) / 10.6, x = (v: number) => 20 + v * u, base = 4 * u + 12, y = (v: number) => base - v * u, p = h / z, shown = p * 1;
  return (
    <Frame caption="Van opzij gezien. Links je oog, dan het scherm op afstand 1, rechts een boom. Waar de lijn van je oog naar de top het scherm raakt, teken je de top.">
      <div ref={ref}>
        <svg className="fig" width={W} height={base + 40} role="img" aria-label={`Boom van hoogte ${h} op afstand ${z}: op het scherm ${nl(shown)} hoog`} style={{ width: W }}>
          <line x1={x(0)} x2={x(10.4)} y1={y(0)} y2={y(0)} stroke="var(--ink-3)" />
          <path d={`M${x(0)} ${y(0)}L${x(z)} ${y(h)}`} stroke="var(--ink-2)" strokeDasharray="5 4" fill="none" />
          <line x1={x(1)} x2={x(1)} y1={y(3.9)} y2={y(0)} stroke="var(--blue)" strokeWidth={2} /><line x1={x(1)} x2={x(1)} y1={y(p)} y2={y(0)} stroke="var(--red)" strokeWidth={6} /><circle cx={x(1)} cy={y(p)} r={5} fill="var(--red)" />
          <line x1={x(z)} x2={x(z)} y1={y(h)} y2={y(0)} stroke="var(--ink)" strokeWidth={4} /><path d={`M${x(z)} ${y(h)}l${-0.45 * u} ${0.9 * u}h${0.9 * u}z`} fill="var(--ink)" />
          <circle cx={x(0)} cy={y(0)} r={7} fill="var(--ink)" /><text x={x(0) - 12} y={y(0) + 22} fontSize={12}>oog</text><text x={x(1)} y={y(0) + 34} textAnchor="middle" fontSize={12} style={{ fill: 'var(--blue)' }}>scherm</text><text x={x(z)} y={y(0) + 20} textAnchor="middle" fontSize={12}>afstand {nl(z, 1)}</text>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>op het scherm <b className="r">{nl(shown)}</b> hoog</span><span>{nl(h, 1)} gedeeld door {nl(z, 1)}</span></div>
      <div className="controls"><Slider id="oog-z" label="afstand" value={z} min={2} max={10} step={0.5} onChange={setZ} show={nl(z, 1)} /><Slider id="oog-h" label="hoogte van de boom" value={h} min={1} max={3.5} step={0.5} onChange={setH} show={nl(h, 1)} /></div>
    </Frame>
  );
}

const V8 = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const FACES = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];

/** Een draaiende kubus, met of zonder perspectief. */
export function CubeView() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(30);
  const [b, setB] = useState(25);
  const [d, setD] = useState(4);
  const [persp, setPersp] = useState(true);
  const W = Math.min(w, 340), H = 250, ca = Math.cos((a * Math.PI) / 180), sa = Math.sin((a * Math.PI) / 180), cb = Math.cos((b * Math.PI) / 180), sb = -Math.sin((b * Math.PI) / 180);
  const pts = V8.map(([x, y, z]) => { const x1 = ca * x + sa * z, z1 = -sa * x + ca * z, y1 = cb * y - sb * z1, z2 = sb * y + cb * z1, f = persp ? 2.55 / (z2 + d) * d ** 0.35 : 0.72; return [W / 2 + x1 * f * 62, H / 2 - y1 * f * 62, z2 + d]; });
  const area = (f: number[]) => f.reduce((s, i, k) => { const p = pts[i], q = pts[f[(k + 1) % 4]]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const COLS = ['var(--red)', 'var(--red)', 'var(--blue)', 'var(--blue)', 'var(--ink-3)', 'var(--ink-3)'];
  return (
    <Frame caption="Dezelfde acht hoekpunten. Met perspectief wordt gedeeld door de afstand, zonder perspectief niet. Stippellijnen zitten aan de achterkant.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Kubus ${persp ? 'met' : 'zonder'} perspectief`} style={{ width: W }}>
          {FACES.map((f, i) => { const front = area(f) > 0; return front ? null : <path key={i} d={f.map((j, k) => `${k ? 'L' : 'M'}${pts[j][0].toFixed(1)} ${pts[j][1].toFixed(1)}`).join('') + 'Z'} fill="none" stroke="var(--ink-3)" strokeDasharray="4 4" />; })}
          {FACES.map((f, i) => (area(f) > 0 ? <path key={i} d={f.map((j, k) => `${k ? 'L' : 'M'}${pts[j][0].toFixed(1)} ${pts[j][1].toFixed(1)}`).join('') + 'Z'} fill={COLS[i]} fillOpacity={0.4} stroke="var(--ink)" strokeWidth={2.4} strokeLinejoin="round" /> : null))}
        </svg>
      </div>
      <Seg options={[{ v: 1, label: 'met perspectief' }, { v: 0, label: 'zonder perspectief' }]} value={persp ? 1 : 0} onChange={(v) => setPersp(!!v)} />
      <div className="controls"><Slider id="kub-a" label="draaien" value={a} min={0} max={360} step={1} onChange={setA} show={`${a}°`} /><Slider id="kub-b" label="kantelen" value={b} min={-60} max={60} step={1} onChange={setB} show={`${String(b).replace('-', '−')}°`} />{persp && <Slider id="kub-d" label="afstand tot je oog" value={d} min={2.2} max={12} step={0.1} onChange={setD} show={nl(d, 1)} />}</div>
    </Frame>
  );
}

// ---------- licht ----------

/** Een bundel licht op een vlak: hoe schuiner, hoe verder uitgesmeerd. */
export function Incidence() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [deg, setDeg] = useState(40);
  const W = Math.min(w, 440), H = 220, t = (deg * Math.PI) / 180, c = Math.cos(t), base = 150, B = 26, half = Math.min(W / 2 - 8, B / Math.max(c, 0.02)), cx = W / 2, L = 150, dx = Math.sin(t), dy = -c;
  const ray = (o: number) => { const x = cx + o; const len = Math.min(L, x + dx * L > W ? (W - x) / Math.max(dx, 1e-6) : L); return `M${x} ${base}L${x + dx * len} ${base + dy * len}`; };
  return (
    <Frame caption="De bundel is altijd even breed. Valt hij schuin, dan moet hetzelfde licht een groter stuk van het vlak verlichten. De balk onder toont hoe fel dat stuk is.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Licht onder ${deg} graden, felheid ${nl(c)}`} style={{ width: W }}>
          <path d={`${ray(-half)}M${cx} ${base}`} stroke="var(--warn)" strokeWidth={2.4} fill="none" /><path d={ray(half)} stroke="var(--warn)" strokeWidth={2.4} fill="none" /><path d={ray(0)} stroke="var(--warn)" strokeWidth={2.4} strokeDasharray="6 5" fill="none" />
          <line x1={cx} x2={cx} y1={base} y2={34} stroke="var(--blue)" strokeWidth={2.4} /><path d={`M${cx - 5} 42L${cx} 32L${cx + 5} 42`} fill="none" stroke="var(--blue)" strokeWidth={2.4} /><text x={cx - 8} y={26} textAnchor="end" fontSize={13} style={{ fill: 'var(--blue)' }}>normaal</text>
          {deg > 0 && <path d={`M${cx} ${base - 40}A40 40 0 0 1 ${cx + 40 * dx} ${base + 40 * dy}`} fill="none" stroke="var(--ink-2)" />}
          <line x1={6} x2={W - 6} y1={base} y2={base} stroke="var(--ink)" strokeWidth={3} /><line x1={cx - half} x2={cx + half} y1={base} y2={base} stroke="var(--warn)" strokeWidth={7} />
          <rect x={6} y={174} width={W - 12} height={34} rx={8} fill={`rgb(${Math.round(255 * c)} ${Math.round(255 * c)} ${Math.round(255 * c)})`} stroke="var(--ink-3)" />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>hoek <b>{deg}°</b></span><span>felheid <b className="r">{nl(c)}</b></span></div>
      <div className="controls"><Slider id="inv-d" label="hoek met de normaal" value={deg} min={0} max={90} step={5} onChange={setDeg} show={`${deg}°`} /></div>
    </Frame>
  );
}

function useCanvas(w: number, h: number, paint: (x: number, y: number) => [number, number, number]) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext('2d'); if (!g) return;
    const im = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = paint(x, y), i = 4 * (y * w + x); im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0);
  });
  return ref;
}

/** Eén bol, met steeds een stukje licht erbij. */
export function LitBall({ k0 = 0 }: { k0?: number }) {
  const [k, setK] = useState(k0);
  const [az, setAz] = useState(-40);
  const [shine, setShine] = useState(20);
  const N = 200, t = (az * Math.PI) / 180, l = [Math.sin(t) * 0.8, 0.6, Math.cos(t) * 0.8];
  const ref = useCanvas(N, N, (px, py) => {
    const x = (px - N / 2 + 0.5) / 88, y = -(py - N / 2 + 0.5) / 88, q = x * x + y * y; if (q > 1) return [38, 40, 46];
    const z = Math.sqrt(1 - q), nl0 = x * l[0] + y * l[1] + z * l[2], dif = Math.max(0, nl0), amb = k >= 2 ? 0.18 : 0, b = k === 0 ? 1 : Math.min(1, amb + dif * (1 - amb)), rz = 2 * nl0 * z - l[2], sp = k >= 3 && nl0 > 0 ? Math.max(0, rz) ** shine : 0;
    return [225 * b + 255 * sp, 55 * b + 255 * sp, 65 * b + 255 * sp].map((v) => Math.min(255, v)) as [number, number, number];
  });
  return (
    <Frame caption="Voor elke pixel van de bol wordt uitgerekend hoe schuin het licht daar invalt.">
      <div style={{ display: 'grid', justifyItems: 'center' }}><canvas ref={ref} className="fig" width={N} height={N} style={{ width: 240, height: 240 }} role="img" aria-label="Verlichte bol" /></div>
      <Seg options={[{ v: 0, label: 'één kleur' }, { v: 1, label: '+ lamp' }, { v: 2, label: '+ omgeving' }, { v: 3, label: '+ glans' }]} value={k} onChange={setK} />
      <div className="controls"><Slider id="bol-a" label="lamp draaien" value={az} min={-120} max={120} step={5} onChange={setAz} show={`${String(az).replace('-', '−')}°`} />{k === 3 && <Slider id="bol-s" label="hoe glad" value={shine} min={2} max={100} step={2} onChange={setShine} show={String(shine)} />}</div>
    </Frame>
  );
}

// ---------- stralen ----------

/** Een straal en een bol, van opzij: mis, raakt of prikt erdoorheen. */
export function RayBall() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [deg, setDeg] = useState(8);
  const W = Math.min(w, 460), u = (W - 20) / 9.4, cx = 6, r = 2, H = 5.6 * u, X = (v: number) => 14 + v * u, Y = (v: number) => H / 2 - v * u, t = (deg * Math.PI) / 180, D = [Math.cos(t), Math.sin(t)], b = D[0] * cx, disc = b * b - (cx * cx - r * r), hit = disc >= 0 ? [b - Math.sqrt(disc), b + Math.sqrt(disc)] : [];
  const n = hit.length ? [(D[0] * hit[0] - cx) / r, (D[1] * hit[0]) / r] : null, L = Math.min(9.2 / D[0], Math.abs(D[1]) > 1e-9 ? 2.75 / Math.abs(D[1]) : 99);
  return (
    <Frame caption="Je oog staat links. De bol heeft straal 2 en zijn middelpunt ligt op afstand 6. De blauwe pijl is de normaal: loodrecht op de bol.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={hit.length ? `Straal raakt op afstand ${nl(hit[0])}` : 'Straal mist de bol'} style={{ width: W }}>
          <circle cx={X(cx)} cy={Y(0)} r={r * u} fill="var(--red)" fillOpacity={0.16} stroke="var(--red)" strokeWidth={2.4} />
          <line x1={X(0)} y1={Y(0)} x2={X(D[0] * L)} y2={Y(D[1] * L)} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 4" /><line x1={X(0)} y1={Y(0)} x2={X(D[0] * (hit[0] ?? L))} y2={Y(D[1] * (hit[0] ?? L))} stroke="var(--ink)" strokeWidth={2.4} />
          {n && <line x1={X(D[0] * hit[0])} y1={Y(D[1] * hit[0])} x2={X(D[0] * hit[0] + n[0] * 1.2)} y2={Y(D[1] * hit[0] + n[1] * 1.2)} stroke="var(--blue)" strokeWidth={3} />}
          {hit.map((h, i) => <circle key={i} cx={X(D[0] * h)} cy={Y(D[1] * h)} r={i ? 5 : 7} fill={i ? 'var(--paper)' : 'var(--red)'} stroke="var(--red)" strokeWidth={2} />)}<circle cx={X(0)} cy={Y(0)} r={7} fill="var(--ink)" />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>onder de wortel <b className={disc < 0 ? 'r' : 'bl'}>{nl(disc)}</b></span>{hit.length ? <span>raakt op afstand <b className="r">{nl(hit[0])}</b> en <b>{nl(hit[1])}</b></span> : <span><b className="r">mis</b></span>}</div>
      <div className="controls"><Slider id="str-d" label="richting van de straal" value={deg} min={-26} max={26} step={1} onChange={setDeg} show={`${String(deg).replace('-', '−')}°`} /></div>
    </Frame>
  );
}

type V = [number, number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], unit = (a: V): V => { const n = Math.sqrt(dot(a, a)); return [a[0] / n, a[1] / n, a[2] / n]; }, mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const BALLS: { c: V; r: number; col: V; m: number }[] = [{ c: [-0.1, 0, 5.4], r: 1, col: [225, 48, 62], m: 0.12 }, { c: [1.75, -0.3, 4.6], r: 0.7, col: [235, 235, 240], m: 0.75 }, { c: [-1.75, -0.45, 4.3], r: 0.55, col: [60, 120, 215], m: 0.2 }, { c: [0.45, -0.72, 3.5], r: 0.28, col: [245, 190, 60], m: 0.1 }];
const RES = [16, 32, 64, 128, 256];

/** Een echte, kleine raytracer: per pixel een straal. */
export function RayTracer({ s0 = 3, r0 = 3 }: { s0?: number; r0?: number }) {
  const [stage, setStage] = useState(s0);
  const [res, setRes] = useState(r0);
  const [lamp, setLamp] = useState(-35);
  const N = RES[res], M = (N * 3) / 4, a = (lamp * Math.PI) / 180, light: V = [6 * Math.sin(a), 5, 4 - 6 * Math.cos(a)];
  const near = (O: V, D: V): [number, number] => { let t = 1e9, id = -2; BALLS.forEach((b, i) => { const q = add(O, b.c, -1), h = dot(q, D), e = h * h - dot(q, q) + b.r * b.r; if (e < 0) return; const s = -h - Math.sqrt(e); if (s > 1e-3 && s < t) { t = s; id = i; } }); if (D[1] < -1e-6) { const s = (-1 - O[1]) / D[1]; if (s > 1e-3 && s < t) { t = s; id = -1; } } return [t, id]; };
  const trace = (O: V, D: V, depth: number): V => {
    const sky: V = mix([205, 222, 240], [96, 142, 205], clamp(D[1] * 1.6, 0, 1)), [t, id] = near(O, D); if (id === -2) return sky;
    const P = add(O, D, t), b = id >= 0 ? BALLS[id] : null, n: V = b ? [(P[0] - b.c[0]) / b.r, (P[1] - b.c[1]) / b.r, (P[2] - b.c[2]) / b.r] : [0, 1, 0];
    let col: V = b ? b.col : (Math.floor(P[0]) + Math.floor(P[2])) & 1 ? [238, 236, 228] : [92, 94, 100];
    if (stage >= 1) { const v = add(light, P, -1), d = Math.sqrt(dot(v, v)), l = unit(v); let k = Math.max(0, dot(n, l)); if (stage >= 2 && k > 0 && near(add(P, n, 1e-3), l)[0] < d) k = 0; col = col.map((c) => c * (0.2 + 0.8 * k)) as V; }
    if (stage >= 3 && depth > 0 && b) col = mix(col, trace(add(P, n, 1e-3), add(D, n, -2 * dot(D, n)), depth - 1), b.m);
    return b ? col : mix(col, sky, clamp((t - 6) / 22, 0, 1));
  };
  const ref = useCanvas(N, M, (x, y) => trace([0, 0.35, 0], unit([((x + 0.5) / N - 0.5) * 1.25, -((y + 0.5) / M - 0.5) * 0.94 - 0.1, 1]), 3));
  return (
    <Frame caption="Dit plaatje wordt nu op jouw apparaat uitgerekend: voor elke pixel gaat er een straal van je oog de wereld in.">
      <canvas ref={ref} className="fig" width={N} height={M} style={{ width: '100%', maxWidth: 460, aspectRatio: '4 / 3', imageRendering: 'pixelated', display: 'block', margin: '0 auto' }} role="img" aria-label="Vier bollen op een geblokte vloer" />
      <div className="readout" aria-live="polite"><span>pixels <b>{N} × {M}</b></span><span>stralen uit je oog <b className="r">{(N * M).toLocaleString('nl-NL')}</b></span></div>
      <Seg options={[{ v: 0, label: 'wat raak ik?' }, { v: 1, label: '+ licht' }, { v: 2, label: '+ schaduw' }, { v: 3, label: '+ spiegeling' }]} value={stage} onChange={setStage} />
      <div className="controls"><Slider id="rt-r" label="scherpte" value={res} min={0} max={4} step={1} onChange={setRes} show={`${N} breed`} /><Slider id="rt-l" label="lamp draaien" value={lamp} min={-80} max={80} step={5} onChange={setLamp} show={`${String(lamp).replace('-', '−')}°`} /></div>
    </Frame>
  );
}
