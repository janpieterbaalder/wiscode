import { useRef, useState, type ReactNode } from 'react';
import { Axes, Frame, Seg, Slider, scale, useDrag, useWidth } from './kit';

// Visualisaties voor de allereerste stappen: tellen, de vier bewerkingen,
// breuken, vergelijkingen als weegschaal en het assenstelsel.

/** Getal met Nederlandse komma en echt minteken. */
export const nl = (v: number, d = 3) => {
  const r = Number(v.toFixed(d));
  return String(r).replace('.', ',').replace('-', '−');
};
const signed = (v: number) => (v < 0 ? `(${nl(v)})` : nl(v));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// ---------- getallenlijn ----------

/** Optellen en aftrekken als sprongen over de getallenlijn. */
export function NumberLine({ min = -10, max = 10, a0 = 3, b0 = 4, op0 = '+', ops = ['+', '−'] }: { min?: number; max?: number; a0?: number; b0?: number; op0?: '+' | '−'; ops?: ('+' | '−')[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const [op, setOp] = useState<'+' | '−'>(op0);
  const r = op === '+' ? a + b : a - b;
  const step = op === '+' ? b : -b; // de sprong, met richting
  const h = 150, y = 96;
  const sx = scale([min - 0.5, max + 0.5], [10, w - 10]);
  const unit = sx(1) - sx(0);
  const every = unit >= 22 ? 1 : unit >= 11 ? 2 : 5;
  const ticks: ReactNode[] = [];
  for (let v = min; v <= max; v++) {
    const big = v === 0;
    ticks.push(<g key={v}>
      <line x1={sx(v)} x2={sx(v)} y1={y - (big ? 9 : 5)} y2={y + (big ? 9 : 5)} stroke="var(--ink)" strokeWidth={big ? 2 : 1.2} />
      {v % every === 0 && <text x={sx(v)} y={y + 24} textAnchor="middle" style={{ fontWeight: big ? 800 : 500, fill: 'var(--ink)' }}>{nl(v)}</text>}
    </g>);
  }
  // sprongen van 1, of één grote boog als het er veel zijn
  const hops: ReactNode[] = [];
  const n = Math.abs(step), dir = Math.sign(step);
  const arc = (x0: number, x1: number, hh: number, key: string, color = 'var(--red)') => {
    const X0 = sx(clamp(x0, min - 0.5, max + 0.5)), X1 = sx(clamp(x1, min - 0.5, max + 0.5));
    return <path key={key} d={`M${X0} ${y - 4} Q${(X0 + X1) / 2} ${y - 4 - hh} ${X1} ${y - 4}`} fill="none" stroke={color} strokeWidth={2} />;
  };
  if (n > 0 && n <= 20 && unit >= 9) for (let i = 0; i < n; i++) hops.push(arc(a + dir * i, a + dir * (i + 1), Math.min(26, unit * 0.9), 'h' + i));
  else if (n > 0) hops.push(arc(a, r, 46, 'big'));
  const out = r < min || r > max;
  return (
    <Frame caption={`Begin bij ${nl(a)} en zet ${Math.abs(b)} stap${Math.abs(b) === 1 ? '' : 'pen'} naar ${step >= 0 ? 'rechts' : 'links'}${(op === '+') !== (b >= 0) ? ' — ' + (op === '+' ? 'een negatief getal erbij gaat naar links' : 'een negatief getal eraf gaat naar rechts') : ''}.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Getallenlijn: ${nl(a)} ${op} ${signed(b)} = ${nl(r)}`}>
          {min < 0 && <rect x={sx(min - 0.5)} y={y - 30} width={sx(0) - sx(min - 0.5)} height={60} fill="var(--blue-soft)" opacity={0.6} />}
          {min < 0 && <text x={sx(min - 0.5) + 4} y={y + 44} style={{ fontSize: 11, fill: 'var(--blue)' }}>onder nul</text>}
          <line x1={sx(min - 0.5)} x2={sx(max + 0.5)} y1={y} y2={y} stroke="var(--ink)" strokeWidth={1.6} />
          {ticks}
          {hops}
          <circle cx={sx(a)} cy={y} r={7} fill="var(--ink)" />
          <text x={sx(a)} y={y - 14 - (n ? Math.min(26, unit * 0.9) : 0)} textAnchor="middle" style={{ fontSize: 11, fill: 'var(--ink-2)' }}>start</text>
          {!out && <circle cx={sx(r)} cy={y} r={8} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />}
          {out && <text x={r > max ? w - 12 : 12} y={y - 40} textAnchor={r > max ? 'end' : 'start'} style={{ fill: 'var(--red)', fontWeight: 700 }}>{nl(r)} valt buiten beeld {r > max ? '→' : '←'}</text>}
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 18 }}><span><b>{nl(a)} {op} {signed(b)} = <span className="r">{nl(r)}</span></b></span></div>
      <div className="controls">
        <Slider id="nl-a" label="startgetal" value={a} min={min} max={max} step={1} onChange={setA} show={nl(a)} />
        <Slider id="nl-b" label={op === '+' ? 'erbij' : 'eraf'} value={b} min={min < 0 ? min : 0} max={max - (min < 0 ? 0 : min)} step={1} onChange={setB} show={nl(b)} />
      </div>
      {ops.length > 1 && <Seg options={ops.map((o) => ({ v: o, label: o === '+' ? 'optellen +' : 'aftrekken −' }))} value={op} onChange={setOp} />}
    </Frame>
  );
}

// ---------- plaatswaarde ----------

/** Een getal als honderdtallen (platen), tientallen (staven) en eenheden (blokjes). */
export function Place({ n0 = 47, max = 99 }: { n0?: number; max?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const H = Math.floor(n / 100), T = Math.floor((n % 100) / 10), E = n % 10;
  const withH = max >= 100;
  // breedte in eenheden: platen (3 per rij), staven, een kolom eenheden, tussenruimtes
  const need = (withH ? 3 * 10 + 3 : 0) + 9 * 1.5 + 1.5 + (withH ? 6 : 3);
  const u = clamp((w - 16) / need, 3, 16);
  const g = u * 0.5;
  const parts: ReactNode[] = [];
  let x = 8;
  const top = 18;
  if (withH) {
    for (let i = 0; i < H; i++) {
      const cx = x + (i % 3) * (10 * u + g), cy = top + Math.floor(i / 3) * (10 * u + g);
      parts.push(<g key={'h' + i}>
        <rect x={cx} y={cy} width={10 * u} height={10 * u} fill="var(--red-soft)" stroke="var(--red)" strokeWidth={1.5} />
        {u >= 5 && Array.from({ length: 9 }, (_, k) => <g key={k} stroke="var(--red)" strokeWidth={0.4} opacity={0.6}><line x1={cx + (k + 1) * u} x2={cx + (k + 1) * u} y1={cy} y2={cy + 10 * u} /><line y1={cy + (k + 1) * u} y2={cy + (k + 1) * u} x1={cx} x2={cx + 10 * u} /></g>)}
      </g>);
    }
    x += 3 * (10 * u + g) + 2 * g;
  }
  for (let i = 0; i < T; i++) {
    const cx = x + i * (u + g);
    parts.push(<g key={'t' + i}>
      <rect x={cx} y={top} width={u} height={10 * u} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth={1.5} />
      {Array.from({ length: 9 }, (_, k) => <line key={k} x1={cx} x2={cx + u} y1={top + (k + 1) * u} y2={top + (k + 1) * u} stroke="var(--blue)" strokeWidth={0.6} />)}
    </g>);
  }
  x += 9 * (u + g) + 2 * g;
  for (let i = 0; i < E; i++) parts.push(<rect key={'e' + i} x={x} y={top + 10 * u - (i + 1) * u - i * (g / 3)} width={u} height={u} fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.5} />);
  const hh = top + (withH ? Math.max(1, Math.ceil(H / 3)) * (10 * u + g) : 10 * u) + 26;
  const words = [withH && `${H} honderdtal${H === 1 ? '' : 'len'}`, `${T} tiental${T === 1 ? '' : 'len'}`, `${E} ${E === 1 ? 'eenheid' : 'eenheden'}`].filter(Boolean);
  return (
    <Frame caption="Tien blokjes vormen een staaf, tien staven een plaat. Zo werkt ons tientallig stelsel.">
      <div ref={ref}>
        <svg className="fig" width={w} height={hh} role="img" aria-label={`${n} als blokjes`}>{parts}</svg>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span><b>{n}</b> = {words.join(' + ')}</span>
        <span>= <b>{[withH && H * 100, T * 10, E].filter((v) => v !== false).join(' + ')}</b></span>
      </div>
      <div className="controls"><Slider id="pl-n" label="getal" value={n} min={0} max={max} step={1} onChange={setN} show={String(n)} /></div>
    </Frame>
  );
}

// ---------- vermenigvuldigen als rechthoek ----------

/** a rijen van b hokjes; optioneel splitsen in twee delen (de verdeelwet). */
export function Area({ a0 = 3, b0 = 4, max = 10, split0 = 0, square = false }: { a0?: number; b0?: number; max?: number; split0?: number; square?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(a0);
  const [b0s, setB] = useState(b0);
  const b = square ? a : b0s;
  const [s, setS] = useState(split0);
  const split = s > 0 && s < b ? s : 0;
  const u = clamp(Math.min((w - 70) / b, 240 / a), 6, 34);
  const ox = 44, oy = 24;
  const cells: ReactNode[] = [];
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
    const left = split && j < split;
    cells.push(<rect key={i + '-' + j} x={ox + j * u + 1} y={oy + i * u + 1} width={u - 2} height={u - 2} rx={Math.min(4, u / 6)} fill={split ? (left ? 'var(--red-soft)' : 'var(--blue-soft)') : 'var(--red-soft)'} stroke={split ? (left ? 'var(--red)' : 'var(--blue)') : 'var(--red)'} strokeWidth={1.2} />);
  }
  const rows = a <= 6 ? Array(a).fill(b).join(' + ') + ` = ${a * b}` : `${a} rijen van ${b}`;
  return (
    <Frame caption={split ? `Splits de ${b} kolommen in ${split} en ${b - split}: twee kleine rechthoeken samen.` : square ? 'Een vierkant: evenveel rijen als kolommen.' : 'Vermenigvuldigen = rijen keer kolommen. Draai de rechthoek in je hoofd: de uitkomst blijft hetzelfde.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={oy + a * u + 30} role="img" aria-label={`${a} keer ${b} hokjes`}>
          {cells}
          <text x={ox - 10} y={oy + (a * u) / 2 + 4} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>{a}</text>
          {split ? (<>
            <text x={ox + (split * u) / 2} y={oy - 8} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--red)' }}>{split}</text>
            <text x={ox + split * u + ((b - split) * u) / 2} y={oy - 8} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--blue)' }}>{b - split}</text>
            <line x1={ox + split * u} x2={ox + split * u} y1={oy - 4} y2={oy + a * u + 4} stroke="var(--ink)" strokeWidth={2} strokeDasharray="4 3" />
          </>) : <text x={ox + (b * u) / 2} y={oy - 8} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>{b}</text>}
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        {square ? <span><b>{a}² = {a} × {a} = <span className="r">{a * a}</span></b></span> : <span><b>{a} × {b} = <span className="r">{a * b}</span></b></span>}
        {split ? <span><b>= {a} × {split} + {a} × {b - split} = {a * split} + {a * (b - split)}</b></span> : !square && <span>{rows}</span>}
      </div>
      <div className="controls">
        <Slider id="ar-a" label={square ? 'zijde' : 'rijen'} value={a} min={1} max={max} step={1} onChange={setA} show={String(a)} />
        {!square && <Slider id="ar-b" label="kolommen" value={b} min={1} max={max} step={1} onChange={(v) => { setB(v); if (s >= v) setS(0); }} show={String(b)} />}
        {split0 > 0 && <Slider id="ar-s" label="splits na kolom" value={split} min={0} max={b - 1} step={1} onChange={setS} show={split ? String(split) : 'niet'} />}
      </div>
    </Frame>
  );
}

// ---------- eerlijk delen ----------

/** Verdeel een aantal stippen eerlijk over groepen; wat overblijft is de rest. */
export function Share({ total0 = 14, groups0 = 4, max = 30 }: { total0?: number; groups0?: number; max?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [t, setT] = useState(total0);
  const [g, setG] = useState(groups0);
  const q = Math.floor(t / g), r = t % g;
  const perRow = Math.min(g, w < 420 ? 4 : 6);
  const bw = (w - 16 - (perRow - 1) * 8) / perRow;
  const d = clamp(bw / 4.6, 7, 14);
  const cols = Math.max(1, Math.floor((bw - 8) / (d * 1.5)));
  const bh = Math.max(1, Math.ceil(q / cols)) * d * 1.5 + 16;
  const rowsOfBoxes = Math.ceil(g / perRow);
  const restH = r ? Math.ceil(r / Math.max(1, Math.floor((w - 24) / (d * 1.5)))) * d * 1.5 + 26 : 0;
  const H = rowsOfBoxes * (bh + 8) + restH + 6;
  const dots: ReactNode[] = [];
  for (let k = 0; k < g; k++) {
    const bx = 8 + (k % perRow) * (bw + 8), by = 4 + Math.floor(k / perRow) * (bh + 8);
    dots.push(<rect key={'b' + k} x={bx} y={by} width={bw} height={bh} rx={10} fill="var(--paper)" stroke="var(--line)" strokeWidth={1.5} />);
    for (let i = 0; i < q; i++) dots.push(<circle key={k + '-' + i} cx={bx + 8 + d * 0.75 + (i % cols) * d * 1.5} cy={by + 8 + d * 0.75 + Math.floor(i / cols) * d * 1.5} r={d / 2} fill="var(--red)" />);
  }
  if (r) {
    const ry = rowsOfBoxes * (bh + 8) + 4;
    const rc = Math.max(1, Math.floor((w - 24) / (d * 1.5)));
    dots.push(<rect key="rest" x={8} y={ry} width={w - 16} height={restH - 6} rx={10} fill="none" stroke="var(--ink-3)" strokeDasharray="5 4" />);
    dots.push(<text key="rt" x={16} y={ry + 14} style={{ fontSize: 11, fill: 'var(--ink-3)' }}>rest</text>);
    for (let i = 0; i < r; i++) dots.push(<circle key={'r' + i} cx={16 + d * 0.75 + (i % rc) * d * 1.5 + 30} cy={ry + 6 + d * 0.75 + Math.floor(i / rc) * d * 1.5} r={d / 2} fill="var(--ink-3)" />);
  }
  return (
    <Frame caption="Deel rond: elke groep krijgt om de beurt er één bij, zolang er genoeg is voor iedereen.">
      <div ref={ref}><svg className="fig" width={w} height={H} role="img" aria-label={`${t} verdeeld over ${g} groepen`}>{dots}</svg></div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span><b>{t} : {g} = <span className="r">{q}</span>{r ? <> rest <span className="bl">{r}</span></> : null}</b></span>
        <span>controle: {g} × {q}{r ? ` + ${r}` : ''} = {t}</span>
      </div>
      <div className="controls">
        <Slider id="sh-t" label="aantal" value={t} min={0} max={max} step={1} onChange={setT} show={String(t)} />
        <Slider id="sh-g" label="groepen" value={g} min={1} max={10} step={1} onChange={setG} show={String(g)} />
      </div>
    </Frame>
  );
}

// ---------- breuken ----------

type Shape = 'pie' | 'bar' | 'grid';

function FracShape({ k, n, shape, w, color, soft, refine = 1 }: { k: number; n: number; shape: Shape; w: number; color: string; soft: string; refine?: number }) {
  if (shape === 'pie') {
    const R = Math.min(70, w / 4), cy = R + 6;
    const wholes = Math.max(1, Math.ceil(k / n));
    const cx = Math.max(R + 6, (w - wholes * (2 * R + 16) + 16) / 2 + R);
    return (
      <svg className="fig" width={w} height={2 * R + 12} role="img" aria-label={`${k} van de ${n} stukken`}>
        {Array.from({ length: wholes }, (_, p) => {
          const X = cx + p * (2 * R + 16);
          const parts = n * refine;
          return <g key={p}>
            {Array.from({ length: parts }, (_, i) => {
              const a0 = (i / parts) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / parts) * 2 * Math.PI - Math.PI / 2;
              const on = p * n + i / refine < k;
              const large = a1 - a0 > Math.PI ? 1 : 0;
              const d = parts === 1 ? '' : `M${X} ${cy}L${X + R * Math.cos(a0)} ${cy + R * Math.sin(a0)}A${R} ${R} 0 ${large} 1 ${X + R * Math.cos(a1)} ${cy + R * Math.sin(a1)}Z`;
              return parts === 1 ? <circle key={i} cx={X} cy={cy} r={R} fill={on ? soft : 'var(--paper)'} stroke={color} strokeWidth={2} /> : <path key={i} d={d} fill={on ? soft : 'var(--paper)'} stroke={color} strokeWidth={i % refine === 0 ? 2 : 0.8} />;
            })}
          </g>;
        })}
      </svg>
    );
  }
  if (shape === 'grid') {
    const s = Math.min(28, (w - 8) / 10), ox = (w - 10 * s) / 2;
    return (
      <svg className="fig" width={w} height={10 * s + 6} role="img" aria-label={`${k} van de 100 hokjes`}>
        {Array.from({ length: 100 }, (_, i) => <rect key={i} x={ox + (i % 10) * s + 1} y={3 + Math.floor(i / 10) * s} width={s - 2} height={s - 2} rx={2} fill={i < k ? soft : 'var(--paper)'} stroke={i < k ? color : 'var(--ink-3)'} strokeOpacity={i < k ? 1 : 0.5} strokeWidth={1} />)}
      </svg>
    );
  }
  const wholes = Math.max(1, Math.ceil(k / n));
  const bw = (w - 12) / Math.max(1, wholes > 1 ? 2 : 1) - (wholes > 1 ? 6 : 0);
  return (
    <svg className="fig" width={w} height={52} role="img" aria-label={`${k} van de ${n} stukken`}>
      {Array.from({ length: wholes }, (_, p) => Array.from({ length: n * refine }, (_, i) => {
        const pw = bw / (n * refine);
        const on = p * n + i / refine < k;
        return <rect key={p + '-' + i} x={6 + p * (bw + 12) + i * pw} y={6} width={pw} height={40} fill={on ? soft : 'var(--paper)'} stroke={color} strokeWidth={i % refine === 0 ? 2 : 0.7} />;
      }))}
    </svg>
  );
}

/** Een breuk als stukken van een taart, strook of honderdveld; optioneel een tweede om te vergelijken. */
export function Fraction({ k0 = 3, n0 = 4, shape0 = 'pie', shapes, maxN = 12, improper = false, compare, refine: refineOn = false }: { k0?: number; n0?: number; shape0?: Shape; shapes?: Shape[]; maxN?: number; improper?: boolean; compare?: [number, number]; refine?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(k0);
  const [n, setN] = useState(n0);
  const [shape, setShape] = useState<Shape>(shape0);
  const [k2, setK2] = useState(compare?.[0] ?? 1);
  const [n2, setN2] = useState(compare?.[1] ?? 2);
  const [m, setM] = useState(1);
  const grid = shape === 'grid';
  const N = grid ? 100 : n;
  const K = Math.min(k, grid ? 100 : improper ? 2 * n : n);
  const val = K / N;
  const exact = Math.abs(val * 1000 - Math.round(val * 1000)) < 1e-9;
  const cmp = compare ? (Math.abs(val - k2 / n2) < 1e-12 ? '=' : val > k2 / n2 ? '>' : '<') : '';
  return (
    <Frame caption={grid ? 'Een honderdveld: elk hokje is 1 honderdste, oftewel 1 procent.' : refineOn && m > 1 ? `Elk stuk in ${m} gesneden: ${K * m} van de ${N * m} stukken is precies evenveel taart.` : 'De noemer zegt in hoeveel gelijke stukken je snijdt, de teller hoeveel je er neemt.'}>
      <div ref={ref}>
        <FracShape k={K} n={N} shape={shape} w={w} color="var(--red)" soft="var(--red-fill)" refine={grid ? 1 : m} />
        {compare && !grid && <FracShape k={k2} n={n2} shape={shape} w={w} color="var(--blue)" soft="var(--blue-fill)" />}
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span><b className="r">{refineOn && m > 1 ? `${K}/${N} = ${K * m}/${N * m}` : `${K}/${N}`}</b></span>
        <span>= <b>{exact ? '' : '≈ '}{nl(val)}</b></span>
        <span>= <b>{nl(val * 100, 1)}%</b></span>
        {compare && !grid && <span><b className="r">{K}/{N}</b> {cmp} <b className="bl">{k2}/{n2}</b></span>}
      </div>
      <div className="controls">
        <Slider id="fr-k" label="teller (genomen stukken)" value={K} min={0} max={grid ? 100 : improper ? 2 * n : n} step={1} onChange={setK} show={String(K)} />
        {!grid && <Slider id="fr-n" label="noemer (stukken in totaal)" value={n} min={1} max={maxN} step={1} onChange={(v) => { setN(v); setK((x) => Math.min(x, improper ? 2 * v : v)); }} show={String(n)} />}
        {compare && !grid && <>
          <Slider id="fr-k2" label="blauwe teller" value={k2} min={0} max={n2} step={1} onChange={setK2} show={String(k2)} />
          <Slider id="fr-n2" label="blauwe noemer" value={n2} min={1} max={maxN} step={1} onChange={(v) => { setN2(v); setK2((x) => Math.min(x, v)); }} show={String(n2)} />
        </>}
        {refineOn && !grid && <Slider id="fr-m" label="snijd elk stuk in" value={m} min={1} max={4} step={1} onChange={setM} show={`${m}`} />}
      </div>
      {shapes && shapes.length > 1 && <Seg options={shapes.map((s) => ({ v: s, label: s === 'pie' ? 'taart' : s === 'bar' ? 'strook' : 'honderdveld' }))} value={shape} onChange={setShape} />}
    </Frame>
  );
}

// ---------- weegschaal ----------

/** a·x + b = c als weegschaal: doe aan beide kanten hetzelfde, dan blijft hij in evenwicht. */
export function Balance({ a0 = 2, b0 = 3, c0 = 11, xmax = 10 }: { a0?: number; b0?: number; c0?: number; xmax?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [eq, setEq] = useState({ a: a0, b: b0, c: c0 });
  const [x, setX] = useState(1);
  const { a, b, c } = eq;
  const L = a * x + b, R = c;
  const tilt = clamp((R - L) * 2.2, -14, 14); // graden; zwaardere kant zakt
  const cx = w / 2, pivotY = 70, arm = Math.min(w * 0.36, 210);
  const rad = (tilt * Math.PI) / 180;
  const end = (s: number) => [cx + s * arm * Math.cos(rad), pivotY + s * arm * Math.sin(rad)];
  const [lx, ly] = end(-1), [rx, ry] = end(1);
  const s = clamp(arm / 6.5, 16, 26);
  const pan = (px: number, py: number, items: ('x' | 1)[], key: string) => {
    const per = 5;
    return <g key={key}>
      <line x1={px} y1={py} x2={px - arm * 0.42} y2={py + 34} stroke="var(--ink-3)" />
      <line x1={px} y1={py} x2={px + arm * 0.42} y2={py + 34} stroke="var(--ink-3)" />
      <rect x={px - arm * 0.46} y={py + 34} width={arm * 0.92} height={5} rx={2.5} fill="var(--ink)" />
      {items.map((it, i) => {
        const col = i % per, row = Math.floor(i / per);
        const ix = px - (Math.min(items.length, per) * (s + 3)) / 2 + col * (s + 3);
        const iy = py + 34 - (row + 1) * (s + 3);
        return it === 'x'
          ? <g key={i}><rect x={ix} y={iy} width={s} height={s} rx={4} fill="var(--blue-soft)" stroke="var(--blue)" strokeWidth={1.6} /><text x={ix + s / 2} y={iy + s / 2 + 4} textAnchor="middle" style={{ fontWeight: 800, fill: 'var(--blue)', fontStyle: 'italic' }}>x</text></g>
          : <rect key={i} x={ix + 2} y={iy + 2} width={s - 4} height={s - 4} rx={2} fill="var(--ink)" />;
      })}
    </g>;
  };
  const left: ('x' | 1)[] = [...Array(a).fill('x'), ...Array(b).fill(1)];
  const right: (1)[] = Array(c).fill(1);
  const rows = Math.max(Math.ceil(left.length / 5), Math.ceil(right.length / 5));
  const H = pivotY + 60 + Math.max(0, rows - 2) * (s + 3) + 40;
  const solved = a === 1 && b === 0;
  const canDiv = b === 0 && a > 1 && c % a === 0;
  const eqText = `${a === 1 ? '' : a}x${b ? ` + ${b}` : ''} = ${c}`;
  return (
    <Frame caption={solved ? `Opgelost: x = ${c}. Controle: zet x = ${c} in de oorspronkelijke vergelijking.` : 'Een vergelijking is een weegschaal in evenwicht. Haal aan beide kanten hetzelfde weg, of deel beide kanten door hetzelfde getal.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={H + (rows > 2 ? 0 : 0)} role="img" aria-label={`Weegschaal: ${eqText}, met x = ${x}`}>
          <g transform={`translate(0 ${Math.max(0, rows - 2) * (s + 3)})`}>
            <polygon points={`${cx},${pivotY} ${cx - 16},${pivotY + 46} ${cx + 16},${pivotY + 46}`} fill="var(--paper-3)" stroke="var(--ink-3)" />
            <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="var(--ink)" strokeWidth={4} strokeLinecap="round" />
            <circle cx={cx} cy={pivotY} r={5} fill="var(--red)" />
            {pan(lx, ly, left, 'L')}
            {pan(rx, ry, right, 'R')}
          </g>
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 17 }}>
        <span><b>{eqText}</b></span>
        <span>met x = {x}: links <b>{L}</b>, rechts <b>{R}</b> {L === R ? <b className="r">— in evenwicht!</b> : L > R ? '(links te zwaar)' : '(rechts te zwaar)'}</span>
      </div>
      <div className="controls"><Slider id="bl-x" label="probeer x =" value={x} min={0} max={xmax} step={1} onChange={setX} show={String(x)} /></div>
      <div className="seg">
        <button disabled={b < 1 || c < 1} onClick={() => setEq({ a, b: b - 1, c: c - 1 })}>Aan beide kanten 1 blokje weg</button>
        <button disabled={!canDiv} onClick={() => setEq({ a: 1, b: 0, c: c / a })}>Beide kanten delen door {a}</button>
        <button onClick={() => setEq({ a: a0, b: b0, c: c0 })}>Opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- assenstelsel ----------

/** Sleep een punt over een rooster en lees zijn coördinaten af. */
export function Coords({ p0 = [3, 2], range = 5, target }: { p0?: [number, number]; range?: number; target?: [number, number] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [p, setP] = useState<[number, number]>(p0);
  const h = Math.round(Math.min(380, Math.max(260, w * 0.8)));
  const span = range + 0.6;
  const sx = scale([-span * (w / h), span * (w / h)], [0, w]), sy = scale([-span, span], [h, 0]);
  const drag = useDrag(svg, (X, Y) => setP([clamp(Math.round(sx.inv(X)), -range * 2, range * 2), clamp(Math.round(sy.inv(Y)), -range, range)]));
  const [x, y] = p;
  const quad = x === 0 && y === 0 ? 'de oorsprong' : x === 0 ? 'op de y-as' : y === 0 ? 'op de x-as' : x > 0 ? (y > 0 ? 'rechtsboven' : 'rechtsonder') : (y > 0 ? 'linksboven' : 'linksonder');
  const hit = target && target[0] === x && target[1] === y;
  return (
    <Frame caption={target ? `Sleep het rode punt naar (${target[0]}, ${target[1]}).` : 'Eerst opzij (x), dan omhoog (y). Sleep het punt.'}>
      <div ref={ref}>
        <svg ref={svg} className="fig" width={w} height={h} role="img" aria-label={`Punt op (${x}, ${y})`} {...drag('p')}>
          <Axes sx={sx} sy={sy} xStep={1} yStep={1} />
          <text x={w - 8} y={sy(0) - 8} textAnchor="end" style={{ fontWeight: 700, fill: 'var(--ink)' }}>x</text>
          <text x={sx(0) + 8} y={14} style={{ fontWeight: 700, fill: 'var(--ink)' }}>y</text>
          <path d={`M${sx(0)} ${sy(0)}H${sx(x)}V${sy(y)}`} fill="none" stroke="var(--blue)" strokeWidth={2} strokeDasharray="5 4" />
          {target && <circle cx={sx(target[0])} cy={sy(target[1])} r={11} fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="3 3" />}
          <circle cx={sx(x)} cy={sy(y)} r={9} className="handle r" />
          <circle cx={sx(x)} cy={sy(y)} r={24} className="hit" />
        </svg>
      </div>
      <div className="readout" style={{ fontSize: 17 }}>
        <span><b className="r">({x}, {y})</b></span>
        <span>{x >= 0 ? `${x} naar rechts` : `${-x} naar links`}, {y >= 0 ? `${y} omhoog` : `${-y} omlaag`} — {quad}</span>
        {hit && <b className="r">Raak!</b>}
      </div>
    </Frame>
  );
}
