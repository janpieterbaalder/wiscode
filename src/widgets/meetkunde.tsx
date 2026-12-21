import { useRef, useState } from 'react';
import { fmt, Frame, Seg, Slider, useDrag, useWidth } from './kit';

// Figuren voor de cursus Meetkunde en goniometrie.

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const DEG = Math.PI / 180;
const nl = (v: number, d = 2) => fmt(v, d).replace('.', ',');

type Pt = [number, number];

/** Taartpunt met top p, van richting t1 naar t2 (schermhoeken), straal r. */
function wedge(p: Pt, t1: number, t2: number, r: number) {
  let d = t2 - t1;
  while (d <= -Math.PI) d += 2 * Math.PI;
  while (d > Math.PI) d -= 2 * Math.PI;
  const a: Pt = [p[0] + r * Math.cos(t1), p[1] + r * Math.sin(t1)];
  const b: Pt = [p[0] + r * Math.cos(t1 + d), p[1] + r * Math.sin(t1 + d)];
  return `M${p[0]} ${p[1]}L${a[0]} ${a[1]}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${b[0]} ${b[1]}Z`;
}

const COLORS = [
  { line: 'var(--red)', soft: 'var(--red-soft)' },
  { line: 'var(--blue)', soft: 'var(--blue-soft)' },
  { line: 'var(--ink-2)', soft: 'var(--paper-3)' },
];

// ---------- hoeksom van een driehoek ----------

/** Sleep de hoekpunten van een driehoek; de drie hoeken blijven samen 180°. Met `torn` worden ze ook naast elkaar gelegd. */
export function AngleSum({ torn = false, pts0 = [[0.1, 0.88], [0.9, 0.88], [0.36, 0.1]] }: { torn?: boolean; pts0?: Pt[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [pts, setPts] = useState<Pt[]>(pts0);
  const h = Math.round(clamp(w * 0.55, 180, 280));
  const H = h + (torn ? 80 : 0);
  const P: Pt[] = pts.map(([x, y]) => [x * w, y * h]);
  const drag = useDrag(svg, (x, y, id) => {
    const i = Number(id);
    const nx = clamp(x, 14, w - 14) / w, ny = clamp(y, 14, h - 14) / h;
    const next = pts.map((p, j) => (j === i ? [nx, ny] : p)) as Pt[];
    const q = next.map(([a, b]) => [a * w, b * h]);
    const area = Math.abs((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1])) / 2;
    if (area > 300) setPts(next);
  });
  const info = P.map((p, i) => {
    const q = P[(i + 1) % 3], r = P[(i + 2) % 3];
    const t1 = Math.atan2(q[1] - p[1], q[0] - p[0]), t2 = Math.atan2(r[1] - p[1], r[0] - p[0]);
    const u = [q[0] - p[0], q[1] - p[1]], v = [r[0] - p[0], r[1] - p[1]];
    const lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]);
    const ang = Math.acos(clamp((u[0] * v[0] + u[1] * v[1]) / (lu * lv), -1, 1));
    const bis = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv];
    const lb = Math.hypot(bis[0], bis[1]) || 1;
    const rad = Math.min(30, 0.4 * Math.min(lu, lv));
    return { p, t1, t2, ang, rad, lab: [p[0] + (bis[0] / lb) * (rad + 16), p[1] + (bis[1] / lb) * (rad + 16) + 4] as Pt };
  });
  const a = Math.round(info[0].ang / DEG), b = Math.round(info[1].ang / DEG), c = 180 - a - b;
  const shown = [a, b, c];
  const names = ['α', 'β', 'γ'];
  const base: Pt = [w / 2, h + 64];
  let start = Math.PI;
  return (
    <Frame caption={torn ? 'Sleep de hoekpunten. Onder de driehoek liggen de drie hoeken naast elkaar: samen altijd een gestrekte hoek.' : 'Sleep de hoekpunten en kijk naar de som van de hoeken.'}>
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={H} role="img" aria-label={`Driehoek met hoeken ${a}, ${b} en ${c} graden`}>
          {info.map((s, i) => <path key={'w' + i} d={wedge(s.p, s.t1, s.t2, s.rad)} fill={COLORS[i].soft} stroke={COLORS[i].line} strokeWidth={1.5} />)}
          <polygon points={P.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--ink)" strokeWidth={2.2} strokeLinejoin="round" />
          {info.map((s, i) => <text key={'t' + i} x={s.lab[0]} y={s.lab[1]} textAnchor="middle" style={{ fontWeight: 700, fill: COLORS[i].line }}>{shown[i]}°</text>)}
          {P.map((p, i) => <g key={'h' + i}><circle cx={p[0]} cy={p[1]} r={7} className="handle" /><circle cx={p[0]} cy={p[1]} r={22} className="hit" {...drag(String(i))} /></g>)}
          {torn && (
            <g>
              <line x1={base[0] - 70} x2={base[0] + 70} y1={base[1]} y2={base[1]} stroke="var(--ink)" strokeWidth={2} />
              {info.map((s, i) => {
                const d = wedge(base, start, start + s.ang, 46);
                start += s.ang;
                return <path key={'g' + i} d={d} fill={COLORS[i].soft} stroke={COLORS[i].line} strokeWidth={1.5} />;
              })}
              <circle cx={base[0]} cy={base[1]} r={3} fill="var(--ink)" />
            </g>
          )}
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        {shown.map((v, i) => <span key={i}>{names[i]} = <b style={{ color: COLORS[i].line }}>{v}°</b></span>)}
        <span>samen <b className="r">180°</b></span>
      </div>
    </Frame>
  );
}

// ---------- cirkel in taartpunten ----------

/** Snijd een cirkel in taartpunten en leg ze om en om: dat wordt bijna een rechthoek van π·r bij r. */
export function CircleSlices({ n0 = 8 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const R = Math.round(clamp(w * 0.19, 48, 78));
  const c = 2 * R * Math.sin(Math.PI / n);
  const phi = Math.PI / n;
  const W = (n / 2) * c + c / 2;
  const cx = w / 2, cy = R + 10;
  const top = 2 * R + 40, yb = top + R;
  const x0 = (w - W) / 2;
  const H = yb + 46;
  const slices = [];
  for (let k = 0; k < n; k++) {
    const t1 = (2 * Math.PI * k) / n - Math.PI / 2, t2 = t1 + (2 * Math.PI) / n;
    slices.push(<path key={'c' + k} d={wedge([cx, cy], t1, t2, R)} fill={k % 2 ? 'var(--blue-soft)' : 'var(--red-soft)'} stroke={k % 2 ? 'var(--blue)' : 'var(--red)'} strokeWidth={1} />);
  }
  const strip = [];
  for (let j = 0; j < n / 2; j++) {
    const px = x0 + c / 2 + j * c;
    strip.push(<path key={'u' + j} d={`M${px} ${yb}L${px - R * Math.sin(phi)} ${yb - R * Math.cos(phi)}A${R} ${R} 0 0 1 ${px + R * Math.sin(phi)} ${yb - R * Math.cos(phi)}Z`} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1} />);
    const qx = x0 + c + j * c, yt = yb - R * Math.cos(phi);
    strip.push(<path key={'d' + j} d={`M${qx} ${yt}L${qx - R * Math.sin(phi)} ${yb}A${R} ${R} 0 0 0 ${qx + R * Math.sin(phi)} ${yb}Z`} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth={1} />);
  }
  const breed = ((n / 2) * c) / R;
  return (
    <Frame caption="Meer stukken maakt de vorm rechter. De bovenkant is de helft van de omtrek (rood), de hoogte is de straal.">
      <div ref={ref}>
        <svg className="fig" width={w} height={H} role="img" aria-label={`Cirkel in ${n} stukken, omgelegd tot bijna een rechthoek`}>
          {slices}
          <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke="var(--ink)" strokeWidth={2} />
          <text x={cx + R / 2} y={cy - 6} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>r</text>
          {strip}
          <text x={x0 - 8} y={yb - R / 2 + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>r</text>
          <text x={w / 2} y={yb + 34} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>bijna π · r breed</text>
        </svg>
      </div>
      <div className="readout">
        <span>{n} stukken</span>
        <span>breedte ≈ <b className="r">{nl(breed)}</b> · r</span>
        <span>π ≈ <b>3,14</b></span>
      </div>
      <div className="controls">
        <Slider id="cs-n" label="aantal stukken" value={n} min={4} max={48} step={2} onChange={setN} show={String(n)} />
      </div>
    </Frame>
  );
}

// ---------- Pythagoras met vier driehoeken ----------

/** Twee keer dezelfde vier driehoeken in hetzelfde vierkant: wat overblijft is c², of a² + b². */
export function Pythagoras({ a0 = 3, b0 = 4, mode0 = 'c' }: { a0?: number; b0?: number; mode0?: 'c' | 'ab' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [mode, setMode] = useState<'c' | 'ab'>(mode0);
  const L = a + b;
  const S = Math.min(w - 40, 300);
  const u = S / L;
  const ox = (w - S) / 2 + 6, oy = 18;
  const X = (x: number) => ox + x * u, Y = (y: number) => oy + y * u;
  const poly = (ps: Pt[]) => ps.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
  const tri = mode === 'c'
    ? [[[0, 0], [a, 0], [0, b]], [[L, 0], [L, a], [a, 0]], [[L, L], [b, L], [L, a]], [[0, L], [0, b], [b, L]]]
    : [[[a, 0], [L, 0], [L, a]], [[a, 0], [a, a], [L, a]], [[0, a], [a, a], [0, L]], [[a, a], [a, L], [0, L]]];
  const lab = (x: number, y: number, t: string) => <text x={X(x)} y={Y(y) + 6} textAnchor="middle" style={{ fontWeight: 700, fontSize: 17, fill: 'var(--ink)' }}>{t}</text>;
  const c2 = a * a + b * b;
  return (
    <Frame caption="Dezelfde vier driehoeken liggen in hetzelfde grote vierkant. Wat overblijft (rood) is dus in beide gevallen even groot.">
      <div ref={ref}>
        <svg className="fig" width={w} height={S + oy + 10} role="img" aria-label={mode === 'c' ? 'Vier driehoeken laten een scheef vierkant c kwadraat vrij' : 'Vier driehoeken laten twee vierkanten a kwadraat en b kwadraat vrij'}>
          <rect x={X(0)} y={Y(0)} width={S} height={S} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1.5} />
          {tri.map((t, i) => <polygon key={i} points={poly(t as Pt[])} fill="var(--paper-3)" stroke="var(--ink)" strokeWidth={1.5} strokeLinejoin="round" />)}
          {mode === 'c' ? lab(L / 2, L / 2, 'c²') : <>{lab(a / 2, a / 2, 'a²')}{lab(a + b / 2, a + b / 2, 'b²')}</>}
          <text x={X(a / 2)} y={oy - 5} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>a</text>
          <text x={X(a + b / 2)} y={oy - 5} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>b</text>
          {mode === 'c'
            ? <><text x={X(0) - 10} y={Y(b / 2) + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>b</text><text x={X(0) - 10} y={Y(b + a / 2) + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>a</text></>
            : <><text x={X(0) - 10} y={Y(a / 2) + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>a</text><text x={X(0) - 10} y={Y(a + b / 2) + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>b</text></>}
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span><b>{nl(a * a)} + {nl(b * b)} = <span className="r">{nl(c2)}</span></b></span>
        <span>c = √{nl(c2)} ≈ <b className="r">{nl(Math.sqrt(c2))}</b></span>
      </div>
      <Seg options={[{ v: 'c' as const, label: 'opstelling 1' }, { v: 'ab' as const, label: 'opstelling 2' }]} value={mode} onChange={setMode} />
      <div className="controls">
        <Slider id="py-a" label="a" value={a} min={1} max={6} step={0.5} onChange={setA} show={nl(a, 1)} />
        <Slider id="py-b" label="b" value={b} min={1} max={6} step={0.5} onChange={setB} show={nl(b, 1)} />
      </div>
    </Frame>
  );
}

// ---------- schaduwen en gelijkvormigheid ----------

/** Een stok van 1 meter en een toren in dezelfde zon: hoogte en schaduw hebben dezelfde verhouding. */
export function Shadow({ height = 5, angle0 = 40, hide = false }: { height?: number; angle0?: number; hide?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [ang, setAng] = useState(angle0);
  const t = Math.tan(ang * DEG);
  const s1 = 1 / t, s2 = height / t;
  const xs = 0.6, xt = 3.4;
  const X = xt + height / Math.tan(25 * DEG) + 0.6;
  const k = (w - 16) / X;
  const gy = Math.round(height * k + 34);
  const px = (m: number) => 8 + m * k;
  const ray = (x: number, hgt: number) => {
    const back = 2.2;
    return <line x1={px(x - back)} y1={gy - (hgt + back * t) * k} x2={px(x + hgt / t)} y2={gy} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="4 4" />;
  };
  return (
    <Frame caption="De zonnestralen lopen evenwijdig. Daardoor hebben de twee driehoeken dezelfde hoeken: de grote is een vergroting van de kleine.">
      <div ref={ref}>
        <svg className="fig" width={w} height={gy + 30} role="img" aria-label={`Zonnehoogte ${ang} graden, stok en toren met schaduw`}>
          {ray(xs, 1)}{ray(xt, height)}
          <line x1={0} x2={w} y1={gy} y2={gy} stroke="var(--ink)" strokeWidth={1.5} />
          <line x1={px(xs)} x2={px(xs + s1)} y1={gy} y2={gy} stroke="var(--blue)" strokeWidth={5} strokeLinecap="round" />
          <line x1={px(xt)} x2={px(xt + s2)} y1={gy} y2={gy} stroke="var(--blue)" strokeWidth={5} strokeLinecap="round" />
          <line x1={px(xs)} x2={px(xs)} y1={gy} y2={gy - k} stroke="var(--red)" strokeWidth={4} strokeLinecap="round" />
          <rect x={px(xt) - 4} y={gy - height * k} width={8} height={height * k} fill="var(--red)" />
          <text x={px(xs)} y={gy - k - 6} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--red)' }}>1 m</text>
          <text x={px(xt) - 8} y={gy - (height * k) / 2} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--red)' }}>{hide ? '?' : `${nl(height)} m`}</text>
          <text x={px(xt + s2 / 2)} y={gy + 18} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--blue)' }}>{nl(s2)} m</text>
          <text x={px(xs + s1 / 2)} y={gy + 18} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--blue)' }}>{nl(s1)}</text>
        </svg>
      </div>
      <div className="readout">
        <span>stok: 1 : <b className="bl">{nl(s1)}</b></span>
        {!hide && <span>toren: {nl(height)} : <b className="bl">{nl(s2)}</b></span>}
        <span>hoogte ÷ schaduw = <b className="r">{nl(t)}</b>{hide ? '' : ' bij allebei'}</span>
      </div>
      <div className="controls">
        <Slider id="sh-a" label="zonnehoogte" value={ang} min={25} max={70} step={1} onChange={setAng} show={`${Math.round(ang)}°`} />
      </div>
    </Frame>
  );
}

// ---------- verhoudingen in een rechthoekige driehoek ----------

type Ratio = 'sin' | 'cos' | 'tan';

/** Rechthoekige driehoek met een hoek en een grootte: de verhoudingen hangen alleen van de hoek af. */
export function Ratios({ angle0 = 35, size0 = 6, show = ['sin', 'cos', 'tan'] }: { angle0?: number; size0?: number; show?: Ratio[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [ang, setAng] = useState(angle0);
  const [r, setR] = useState(size0);
  const h = 240;
  const u = Math.min((w - 70) / 10, (h - 40) / 10);
  const s = Math.sin(ang * DEG), c = Math.cos(ang * DEG);
  const A: Pt = [24, h - 22], C: Pt = [24 + r * c * u, h - 22], B: Pt = [24 + r * c * u, h - 22 - r * s * u];
  const sq = Math.min(12, r * s * u * 0.4, r * c * u * 0.4);
  const tA = Math.atan2(B[1] - A[1], B[0] - A[0]);
  const txt = (p: Pt, t: string, color: string, anchor: 'start' | 'middle' | 'end' = 'middle') => <text x={p[0]} y={p[1]} textAnchor={anchor} style={{ fontWeight: 700, fill: color }}>{t}</text>;
  return (
    <Frame caption="Rood: de overstaande zijde (tegenover de hoek). Blauw: de aanliggende zijde. Zwart: de schuine zijde. Verander de grootte: de verhoudingen blijven gelijk.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Rechthoekige driehoek met hoek ${ang} graden`}>
          <path d={wedge(A, 0, tA, 28)} fill="var(--paper-3)" stroke="var(--ink-2)" strokeWidth={1.2} />
          <path d={`M${C[0] - sq} ${C[1]}V${C[1] - sq}H${C[0]}`} fill="none" stroke="var(--ink-2)" strokeWidth={1.2} />
          <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke="var(--blue)" strokeWidth={4} strokeLinecap="round" />
          <line x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} stroke="var(--red)" strokeWidth={4} strokeLinecap="round" />
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" />
          {txt([A[0] + 40, A[1] - 6], `${ang}°`, 'var(--ink-2)', 'start')}
          {txt([(A[0] + C[0]) / 2, A[1] + 17], nl(r * c), 'var(--blue)')}
          {txt([B[0] + 8, (B[1] + C[1]) / 2 + 4], nl(r * s), 'var(--red)', 'start')}
          {txt([(A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2 - 8], nl(r), 'var(--ink)', 'end')}
        </svg>
      </div>
      <div className="readout">
        {show.includes('sin') && <span>overstaand ÷ schuin = <b className="r">{nl(s, 3)}</b></span>}
        {show.includes('cos') && <span>aanliggend ÷ schuin = <b className="bl">{nl(c, 3)}</b></span>}
        {show.includes('tan') && <span>overstaand ÷ aanliggend = <b>{nl(s / c, 3)}</b></span>}
      </div>
      <div className="controls">
        <Slider id="ra-a" label="hoek" value={ang} min={5} max={85} step={1} onChange={setAng} show={`${ang}°`} />
        <Slider id="ra-r" label="schuine zijde" value={r} min={2} max={10} step={0.5} onChange={setR} show={nl(r, 1)} />
      </div>
    </Frame>
  );
}

// ---------- Eratosthenes ----------

/** Evenwijdige zonnestralen op een ronde aarde: de schaduwhoek in de ene stad is de hoek in het middelpunt. */
export function Eratosthenes({ angle0 = 7.2, dist = 800 }: { angle0?: number; dist?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(angle0);
  const R = Math.round(clamp(w * 0.28, 80, 120));
  const cx = w / 2, cy = R + 64, h = cy + R + 14;
  const pos = (deg: number, rr: number): Pt => [cx + rr * Math.cos(-Math.PI / 2 - deg * DEG), cy + rr * Math.sin(-Math.PI / 2 - deg * DEG)];
  const v = a * 2.5; // getekende hoek: overdreven, anders is hij niet te zien
  const S = pos(0, R), Al = pos(v, R), St = pos(v, R + 26), Ss = pos(0, R + 26);
  const omtrek = (dist * 360) / a;
  return (
    <Frame caption="De zon staat zo ver weg dat haar stralen evenwijdig lopen. In Syene (rechts) valt er geen schaduw, in Alexandrië wel. De schaduwhoek is even groot als de hoek in het middelpunt van de aarde. (In de tekening zijn de hoeken 2,5 keer zo groot getekend, anders zie je ze niet.)">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Aarde met twee steden, hoek ${a} graden`}>
          {[-1.25, -0.75, 0.6, 1.1].map((f) => <line key={f} x1={cx + f * R} x2={cx + f * R} y1={4} y2={cy} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="4 5" />)}
          <line x1={St[0]} x2={St[0]} y1={4} y2={St[1]} stroke="var(--red)" strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={Ss[0]} x2={Ss[0]} y1={4} y2={Ss[1]} stroke="var(--red)" strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={cx} cy={cy} r={R} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth={1.5} />
          <line x1={cx} y1={cy} x2={Ss[0]} y2={Ss[1]} stroke="var(--ink)" strokeWidth={1.2} />
          <line x1={cx} y1={cy} x2={St[0]} y2={St[1]} stroke="var(--ink)" strokeWidth={1.2} />
          <line x1={S[0]} y1={S[1]} x2={Ss[0]} y2={Ss[1]} stroke="var(--ink)" strokeWidth={3.5} strokeLinecap="round" />
          <line x1={Al[0]} y1={Al[1]} x2={St[0]} y2={St[1]} stroke="var(--ink)" strokeWidth={3.5} strokeLinecap="round" />
          <path d={wedge([cx, cy], -Math.PI / 2 - v * DEG, -Math.PI / 2, 30)} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1.5} />
          <path d={wedge(St, Math.PI / 2 - v * DEG, Math.PI / 2, 26)} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1.5} />
          <circle cx={S[0]} cy={S[1]} r={4} fill="var(--ink)" /><circle cx={Al[0]} cy={Al[1]} r={4} fill="var(--ink)" />
          <text x={Ss[0] + 8} y={Ss[1] + 4} style={{ fontWeight: 700, fill: 'var(--ink)' }}>Syene</text>
          <text x={St[0] - 8} y={St[1] + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>Alexandrië</text>
          <text x={cx - 6} y={cy + 22} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--red)' }}>{nl(a, 1)}°</text>
        </svg>
      </div>
      <div className="readout">
        <span>{nl(a, 1)}° is <b>1/{nl(360 / a, 1)}</b> van een rondje</span>
        <span>omtrek ≈ {nl(360 / a, 1)} × {dist} km ≈ <b className="r">{Math.round(omtrek / 100) * 100} km</b></span>
      </div>
      <div className="controls">
        <Slider id="er-a" label="schaduwhoek" value={a} min={2} max={24} step={0.1} onChange={setA} show={`${nl(a, 1)}°`} />
      </div>
    </Frame>
  );
}
