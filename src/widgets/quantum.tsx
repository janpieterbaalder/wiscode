import { useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Quantumcomputing. Overal geldt: blauw hoort bij 0, rood bij 1.

const nl = (x: number, d = 2) => { const s = x.toFixed(d).replace('.', ','); return (Number(x.toFixed(d)) === 0 ? s.replace('-', '') : s).replace('-', '−'); };
const pct = (x: number) => `${Math.round(100 * x)}%`;
const mono: CSSProperties = { fontFamily: 'var(--mono)', fontVariantLigatures: 'none' };
const Say = ({ children, bad = false }: { children: ReactNode; bad?: boolean }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: `4px solid ${bad ? 'var(--red)' : 'var(--blue)'}`, margin: '10px 0', fontSize: 14.5 }}>{children}</div>;
const S = Math.SQRT1_2, rad = Math.PI / 180;
const Bar = ({ label, p, color, note }: { label: ReactNode; p: number; color: string; note?: ReactNode }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '76px 1fr 70px', gap: 8, alignItems: 'center', fontSize: 14, minHeight: 28 }}><span style={{ fontWeight: 600 }}>{label}</span><span style={{ height: 14, background: 'var(--paper-3)', borderRadius: 4, overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${100 * p}%`, background: color }} /></span><span style={{ ...mono, fontSize: 13, textAlign: 'right' }}>{note ?? pct(p)}</span></div>
);
const Arrow = ({ x1, y1, x2, y2, color, w = 3.5, dash, o = 1 }: { x1: number; y1: number; x2: number; y2: number; color: string; w?: number; dash?: string; o?: number }) => {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 1.5) return <circle cx={x2} cy={y2} r={3} fill={color} opacity={o} />;
  const u = (x2 - x1) / L, v = (y2 - y1) / L, h = Math.min(w * 3, L * 0.6), k = h * 0.55;
  return <g opacity={o}><line x1={x1} y1={y1} x2={x2 - u * h * 0.8} y2={y2 - v * h * 0.8} stroke={color} strokeWidth={w} strokeDasharray={dash} /><path d={`M${x2} ${y2}L${x2 - u * h - v * k} ${y2 - v * h + u * k}L${x2 - u * h + v * k} ${y2 - v * h - u * k}z`} fill={color} /></g>;
};
const Dial = ({ W, H, R, children, label }: { W: number; H: number; R: number; children: ReactNode; label: string }) => (
  <svg className="fig" width={W} height={H} role="img" aria-label={label} style={{ width: W, margin: '0 auto' }}>
    <circle cx={W / 2} cy={H / 2} r={R} fill="none" stroke="var(--line)" strokeWidth={2} /><path d={`M${W / 2 - R - 8} ${H / 2}H${W / 2 + R + 8}M${W / 2} ${H / 2 - R - 8}V${H / 2 + R + 8}`} stroke="var(--line)" strokeWidth={1.5} />
    <text x={W / 2 + R + 12} y={H / 2 + 5} fontSize={16} fontWeight={700} style={{ fill: 'var(--blue)' }}>0</text><text x={W / 2} y={H / 2 - R - 13} textAnchor="middle" fontSize={16} fontWeight={700} style={{ fill: 'var(--red)' }}>1</text>{children}
  </svg>
);

/** Een qubit: een pijl die je bij het meten kwijtraakt. */
export function QubitArrow({ start = 35 }: { start?: number }) {
  const [prep, setPrep] = useState(start);
  const [hit, setHit] = useState<number | null>(null);
  const [n, setN] = useState([0, 0]);
  const th = (hit === null ? prep : hit * 90) * rad, a = Math.cos(th), b = Math.sin(th), W = 260, H = 236, R = 88, cx = W / 2, cy = H / 2, p1 = Math.sin(prep * rad) ** 2;
  const many = () => { let k = 0; for (let i = 0; i < 100; i++) if (Math.random() < p1) k++; setHit(null); setN([100 - k, k]); };
  return (
    <Frame caption="Een meting geeft altijd 0 of 1, nooit iets ertussenin. Daarna wijst de pijl precies naar wat je zag.">
      <Dial W={W} H={H} R={R} label={`Pijl met schaduwen ${nl(a)} en ${nl(b)}`}>
        <line x1={cx + a * R} y1={cy} x2={cx + a * R} y2={cy - b * R} stroke="var(--ink-3)" strokeDasharray="3 4" /><line x1={cx} y1={cy - b * R} x2={cx + a * R} y2={cy - b * R} stroke="var(--ink-3)" strokeDasharray="3 4" />
        <line x1={cx} y1={cy} x2={cx + a * R} y2={cy} stroke="var(--blue)" strokeWidth={7} opacity={0.75} /><line x1={cx} y1={cy} x2={cx} y2={cy - b * R} stroke="var(--red)" strokeWidth={7} opacity={0.75} />
        <Arrow x1={cx} y1={cy} x2={cx + a * R} y2={cy - b * R} color="var(--ink)" w={4} />
      </Dial>
      <Slider id="qb-hoek" label="draai de pijl" value={prep} min={-180} max={180} step={5} onChange={(v) => { setPrep(v); setHit(null); setN([0, 0]); }} show={`${String(prep).replace('-', '−')}°`} />
      <Bar label={<>0: {nl(a)}</>} p={a * a} color="var(--blue)" /><Bar label={<>1: {nl(b)}</>} p={b * b} color="var(--red)" />
      <Say>{hit !== null ? <>Gemeten: <b style={{ color: hit ? 'var(--red)' : 'var(--blue)' }}>{hit}</b>. De oude stand van de pijl is weg.</> : n[0] + n[1] ? <>Honderd keer dezelfde pijl gemaakt en gemeten: <b style={{ color: 'var(--blue)' }}>{n[0]}× een 0</b> en <b style={{ color: 'var(--red)' }}>{n[1]}× een 1</b>.</> : <>De kans is de schaduw in het <b>kwadraat</b>.</>}</Say>
      <div className="seg"><button onClick={() => { setHit(hit !== null ? hit : Math.random() < p1 ? 1 : 0); setN([0, 0]); }}>Meet</button><button disabled={hit === null} onClick={() => setHit(null)}>Maak de pijl opnieuw</button><button onClick={many}>Meet 100 verse qubits</button></div>
    </Frame>
  );
}

/** Drie filters voor lichtdeeltjes. */
export function PolarFilters() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [m, setM] = useState(45);
  const [mid, setMid] = useState(false);
  const p1 = Math.cos(m * rad) ** 2, end = mid ? p1 * Math.sin(m * rad) ** 2 : 0, W = Math.min(w, 420), H = 128, X = [0.2, 0.5, 0.8].map((f) => f * W), y = 56;
  const seg = (x1: number, x2: number, p: number) => <g><rect x={x1} y={y - 13} width={x2 - x1} height={26} fill="var(--paper-3)" /><rect x={x1} y={y - 13} width={x2 - x1} height={26} fill="var(--warn)" opacity={p} /></g>;
  const filt = (x: number, g: number) => <g><circle cx={x} cy={y} r={31} fill="var(--paper)" stroke="var(--ink)" strokeWidth={2.5} /><g transform={`rotate(${-g} ${x} ${y})`}>{[-18, -9, 0, 9, 18].map((d) => { const h = Math.sqrt(27 * 27 - d * d); return <line key={d} x1={x - h} x2={x + h} y1={y + d} y2={y + d} stroke="var(--ink)" strokeWidth={2} />; })}</g><text x={x} y={112} textAnchor="middle" fontSize={13.5} fontWeight={600}>{g}°</text></g>;
  return (
    <Frame caption="We tellen vanaf het eerste filter. Elk filter meet het licht opnieuw: het laat door, of het houdt tegen.">
      <div ref={ref}><svg className="fig" width={W} height={H} role="img" aria-label={`Na het laatste filter blijft ${pct(end)} over`} style={{ width: W }}>{seg(0, X[0], 1)}{seg(X[0], X[1], 1)}{seg(X[1], X[2], mid ? p1 : 1)}{seg(X[2], W, end)}{filt(X[0], 0)}{mid && filt(X[1], m)}{filt(X[2], 90)}</svg></div>
      <Slider id="pf-m" label="stand van het middelste filter" value={m} min={0} max={90} step={5} onChange={setM} show={mid ? `${m}°` : 'niet geplaatst'} />
      <Say>{mid ? <>Door het middelste filter komt {pct(p1)}. Door het laatste komt daarvan weer {pct(Math.sin(m * rad) ** 2)}.</> : 'Twee filters, dwars op elkaar. Er komt niets doorheen.'} Aan het eind: <b>{pct(end)}</b>.</Say>
      <div className="seg"><button onClick={() => setMid(!mid)}>{mid ? 'Haal het middelste filter weg' : 'Zet er een filter tussen'}</button></div>
    </Frame>
  );
}

const LINE: Record<string, number> = { X: 45, Z: 0, H: 22.5 };
/** Elke poort is hier een spiegel. */
export function GateArrow({ doel = false }: { doel?: boolean }) {
  const [g, setG] = useState<string[]>([]);
  const ang = (l: string[]) => l.reduce((t, k) => 2 * LINE[k] - t, 0), th = ang(g) * rad, old = ang(g.slice(0, -1)) * rad, last = g[g.length - 1];
  const W = 260, H = 236, R = 88, cx = W / 2, cy = H / 2, a = Math.cos(th), b = Math.sin(th), done = doel && Math.abs(b) > 0.999;
  return (
    <Frame caption="De stippellijn is de spiegel van de laatste poort. De vage pijl is de stand ervoor.">
      <Dial W={W} H={H} R={R} label={`Pijl wijst naar ${nl(a)}, ${nl(b)}`}>
        {last && <line x1={cx - 104 * Math.cos(LINE[last] * rad)} y1={cy + 104 * Math.sin(LINE[last] * rad)} x2={cx + 104 * Math.cos(LINE[last] * rad)} y2={cy - 104 * Math.sin(LINE[last] * rad)} stroke="var(--warn)" strokeWidth={2.5} strokeDasharray="7 5" />}
        {last && <Arrow x1={cx} y1={cy} x2={cx + Math.cos(old) * R} y2={cy - Math.sin(old) * R} color="var(--ink-3)" o={0.55} />}<Arrow x1={cx} y1={cy} x2={cx + a * R} y2={cy - b * R} color="var(--ink)" w={4} />
      </Dial>
      <div className="readout" aria-live="polite"><span>pijl <b>({nl(a)}; {nl(b)})</b></span><span>kans op 0 <b className="bl">{pct(a * a)}</b></span><span>kans op 1 <b className="r">{pct(b * b)}</b></span></div>
      <div style={{ ...mono, minHeight: 26, fontSize: 14 }}>0 {g.map((k, i) => <span key={i}> → {k}</span>)}</div>
      {doel && <Say bad={!done && g.length >= 6}>{done ? <>Gelukt, in <b>{g.length}</b> stappen: {g.join(', ')}.</> : 'Doel: laat de pijl recht omhoog of recht omlaag wijzen, zodat je zeker een 1 meet.'}</Say>}
      <div className="seg">{(doel ? ['H', 'Z'] : ['X', 'Z', 'H']).map((k) => <button key={k} disabled={g.length >= 9} onClick={() => setG([...g, k])}>poort {k}</button>)}<button disabled={!g.length} onClick={() => setG(g.slice(0, -1))}>Terug</button><button onClick={() => setG([])}>Opnieuw</button></div>
    </Frame>
  );
}

/** Twee wegen naar elk eindpunt. De pijlen tel je op, en dan pas kwadrateer je. */
export function TwoPaths({ fase = false, meet = false }: { fase?: boolean; meet?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [f, setF] = useState(0);
  const [look, setLook] = useState(false);
  const W = Math.min(w, 420), H = 158, p0 = look ? 0.5 : (1 + Math.cos(f * rad)) / 2, xs = [22, W * 0.48, W - 22], ys = [38, 122];
  const edge = (x1: number, y1: number, x2: number, y2: number, t: string, neg: boolean, up: boolean) => { const mx = x1 + (x2 - x1) * 0.32, my = y1 + (y2 - y1) * 0.32; return <g><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={neg ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={2.5} /><rect x={mx - 21} y={my - 10 + (up ? -10 : 10)} width={42} height={19} rx={5} fill="var(--paper-2)" /><text x={mx} y={my + 4 + (up ? -10 : 10)} textAnchor="middle" fontSize={12.5} fontWeight={600} style={{ ...mono, fill: neg ? 'var(--red)' : 'var(--ink)' }}>{t}</text></g>; };
  const node = (x: number, y: number, t: number) => <g><circle cx={x} cy={y} r={17} fill="var(--paper)" stroke={t ? 'var(--red)' : 'var(--blue)'} strokeWidth={3} /><text x={x} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={700}>{t}</text></g>;
  const sum = (end: number) => {
    const sg = end ? -1 : 1, L = 44, x0 = 66 - (sg * Math.cos(f * rad) > 0.2 ? L : L / 2), y0 = 52, dx = sg * L * Math.cos(f * rad), dy = -sg * L * Math.sin(f * rad), p = end ? 1 - p0 : p0, off = Math.abs(dy) < 6 ? 7 : 0;
    return <div style={{ background: 'var(--paper)', borderRadius: 10, padding: '8px 6px', textAlign: 'center' }}><div style={{ fontSize: 13, fontWeight: 600 }}>eindigt in <b style={{ color: end ? 'var(--red)' : 'var(--blue)' }}>{end}</b></div><svg className="fig" width={132} height={104} role="img" aria-label={`Twee pijlen, samen kans ${pct(p)}`} style={{ width: 132, margin: '0 auto' }}><Arrow x1={x0} y1={y0} x2={x0 + L} y2={y0} color="var(--blue)" /><Arrow x1={x0 + L} y1={y0 + off} x2={x0 + L + dx} y2={y0 + dy + off} color="var(--warn)" />{!look && <Arrow x1={x0} y1={y0 + (off ? -9 : 0)} x2={x0 + L + dx} y2={y0 + dy + (off ? -9 : 0)} color="var(--ink)" w={2.5} dash="5 4" />}</svg><div style={{ fontSize: 14 }}>kans <b>{pct(p)}</b></div></div>;
  };
  return (
    <Frame caption={look ? 'Er is onderweg gemeten. Dan tel je de kansen op, en niet de pijlen: ¼ + ¼.' : 'Blauw is de weg via 0, oranje de weg via 1. De stippelpijl is hun som. De kans is de lengte daarvan in het kwadraat.'}>
      <div ref={ref}><svg className="fig" width={W} height={H} role="img" aria-label="Van 0 via 0 of 1 naar 0 of 1" style={{ width: W }}>
        {edge(xs[0], 80, xs[1], ys[0], '0,71', false, true)}{edge(xs[0], 80, xs[1], ys[1], '0,71', false, false)}{edge(xs[1], ys[0], xs[2], ys[0], '0,71', false, true)}{edge(xs[1], ys[0], xs[2], ys[1], '0,71', false, true)}{edge(xs[1], ys[1], xs[2], ys[0], '0,71', false, false)}{edge(xs[1], ys[1], xs[2], ys[1], '−0,71', true, false)}
        {node(xs[0], 80, 0)}{node(xs[1], ys[0], 0)}{node(xs[1], ys[1], 1)}{node(xs[2], ys[0], 0)}{node(xs[2], ys[1], 1)}
        {look && <text x={xs[1]} y={85} textAnchor="middle" fontSize={13} fontWeight={700}>gemeten!</text>}
        <text x={xs[1] / 2 + 8} y={154} textAnchor="middle" fontSize={12} style={{ fill: 'var(--ink-3)' }}>H</text><text x={(xs[1] + xs[2]) / 2} y={154} textAnchor="middle" fontSize={12} style={{ fill: 'var(--ink-3)' }}>H</text>
      </svg></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }} aria-live="polite">{sum(0)}{sum(1)}</div>
      {fase && <div style={{ marginTop: 12 }}><Slider id="tp-f" label="draai de weg via 1" value={f} min={0} max={360} step={15} onChange={setF} show={`${f}°`} /></div>}
      {meet && <div className="seg" style={{ marginTop: 10 }}><button aria-pressed={look} onClick={() => setLook(!look)}>{look ? 'Meet onderweg niet' : 'Meet onderweg'}</button></div>}
    </Frame>
  );
}

const NAMES = ['00', '01', '10', '11'];
const OPS: Record<string, (v: number[]) => number[]> = {
  'H op A': ([a, b, c, d]) => [S * (a + c), S * (b + d), S * (a - c), S * (b - d)],
  'H op B': ([a, b, c, d]) => [S * (a + b), S * (a - b), S * (c + d), S * (c - d)],
  'X op A': ([a, b, c, d]) => [c, d, a, b],
  CNOT: ([a, b, c, d]) => [a, b, d, c],
};
/** Twee qubits, vier getallen. */
export function TwoQubits() {
  const [v, setV] = useState([1, 0, 0, 0]);
  const [log, setLog] = useState<string[]>([]);
  const [msg, setMsg] = useState<ReactNode>(null);
  const [n, setN] = useState<number[] | null>(null);
  const tied = Math.abs(v[0] * v[3] - v[1] * v[2]) > 1e-9, colA = (k: number) => (k < 2 ? 'var(--blue)' : 'var(--red)');
  const reset = () => { setV([1, 0, 0, 0]); setLog([]); setMsg(null); setN(null); };
  const measure = (q: 0 | 1) => {
    const isOne = (k: number) => (q ? k % 2 === 1 : k > 1), p = v.reduce((s, x, k) => s + (isOne(k) ? x * x : 0), 0), r = Math.random() < p ? 1 : 0, L = Math.sqrt(r ? p : 1 - p), z = v.map((x, k) => (isOne(k) === (r === 1) ? x / L : 0));
    const other = z.reduce((s, x, k) => s + ((q ? k > 1 : k % 2 === 1) ? x * x : 0), 0), nm = q ? 'B' : 'A', on = q ? 'A' : 'B';
    setV(z); setN(null); setLog([...log, `meet ${nm}`]); setMsg(<><b>{nm} is {r}.</b> {other > 0.999 ? <>Dan is {on} zeker 1.</> : other < 0.001 ? <>Dan is {on} zeker 0.</> : <>{on} is nog {pct(1 - other)} om {pct(other)}.</>}</>);
  };
  const many = () => { const c = [0, 0, 0, 0]; for (let i = 0; i < 100; i++) { let r = Math.random(), k = 0; while (k < 3 && (r -= v[k] * v[k]) >= 0) k++; c[k]++; } setN(c); setMsg(null); };
  return (
    <Frame caption="Het eerste cijfer is qubit A, het tweede qubit B. Een staaf omlaag betekent een minteken.">
      <svg className="fig" width={264} height={176} role="img" aria-label={NAMES.map((k, i) => `${k}: ${nl(v[i])}`).join(', ')} style={{ width: 264, margin: '0 auto' }}>
        <line x1={4} x2={260} y1={80} y2={80} stroke="var(--ink-3)" strokeWidth={2} />
        {v.map((x, k) => <g key={k}><rect x={12 + k * 64} y={x >= 0 ? 80 - x * 58 : 80} width={44} height={Math.abs(x) * 58} fill={colA(k)} /><text x={34 + k * 64} y={x >= 0 ? 74 - x * 58 : 95 - x * 58} textAnchor="middle" fontSize={13} style={mono}>{nl(x)}</text><text x={34 + k * 64} y={170} textAnchor="middle" fontSize={16} fontWeight={700} style={mono}>{NAMES[k]}</text></g>)}
      </svg>
      <div style={{ ...mono, fontSize: 13, minHeight: 40 }}>00{log.map((l, i) => <span key={i}> → {l}</span>)}</div>
      <Say bad={tied}>{msg ?? (n ? <>100 keer gemeten: {NAMES.map((k, i) => (n[i] ? <span key={k}><b>{k}</b> {n[i]}× </span> : null))}</> : tied ? <b>Verstrengeld: A en B hebben geen eigen pijl meer.</b> : 'A en B staan los van elkaar. Elk heeft een eigen pijl.')}</Say>
      <div className="seg">{Object.keys(OPS).map((k) => <button key={k} disabled={log.length >= 8} onClick={() => { setV(OPS[k](v)); setLog([...log, k]); setMsg(null); setN(null); }}>{k}</button>)}</div>
      <div className="seg" style={{ marginTop: 8 }}><button disabled={log.length >= 8} onClick={() => measure(0)}>Meet A</button><button disabled={log.length >= 8} onClick={() => measure(1)}>Meet B</button><button onClick={many}>Meet alles 100 keer</button><button onClick={reset}>Opnieuw</button></div>
    </Frame>
  );
}

/** Samen winnen zonder te overleggen. */
export function CoopGame() {
  const [q, setQ] = useState(false);
  const [a, setA] = useState([0, 1]);
  const [b, setB] = useState([0, 1]);
  const [res, setRes] = useState<number | null>(null);
  const win = Math.cos(22.5 * rad) ** 2, rows = [0, 1, 2, 3].map((k) => { const x = k >> 1, y = k & 1; return { x, y, ok: (a[x] ^ b[y]) === (x & y) }; }), p = q ? win : rows.filter((r) => r.ok).length / 4;
  const play = () => { let k = 0; for (let i = 0; i < 1000; i++) if (Math.random() < (q ? win : rows[Math.floor(Math.random() * 4)].ok ? 1 : 0)) k++; setRes(k); };
  const flip = (s: number[], set: (v: number[]) => void, i: number, who: string) => <button aria-label={`${who} zegt bij vraag ${i}: ${s[i]}`} onClick={() => { set(s.map((v, j) => (j === i ? 1 - v : v))); setRes(null); }}>vraag {i}: zeg {s[i]}</button>;
  return (
    <Frame caption="Vraag 1 en 1: dan moeten de antwoorden verschillen. In alle andere gevallen moeten ze gelijk zijn.">
      <Seg options={[{ v: 'n', label: 'vast plan' }, { v: 'q', label: 'verstrengelde qubits' }]} value={q ? 'q' : 'n'} onChange={(v) => { setQ(v === 'q'); setRes(null); }} />
      {!q && <div style={{ display: 'grid', gap: 8, margin: '10px 0' }}>{([['Anna', a, setA], ['Bo', b, setB]] as [string, number[], (v: number[]) => void][]).map(([who, s, set]) => <div key={who} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}><b style={{ width: 42, fontSize: 14 }}>{who}</b><div className="seg">{flip(s, set, 0, who)}{flip(s, set, 1, who)}</div></div>)}</div>}
      <table style={{ width: '100%', fontSize: 13.5, margin: '10px 0', textAlign: 'center' }}><thead><tr><th>vragen</th><th>nodig</th><th>antwoorden</th><th>winst</th></tr></thead><tbody>{rows.map(({ x, y, ok }) => <tr key={`${x}${y}`} style={{ height: 27 }}><td style={mono}>{x} en {y}</td><td>{x & y ? 'verschillend' : 'gelijk'}</td><td style={mono}>{q ? 'toeval, samen' : `${a[x]} en ${b[y]}`}</td><td style={{ fontWeight: 700, color: q || ok ? 'var(--ok)' : 'var(--red)' }}>{q ? pct(win) : ok ? '✓' : '✗'}</td></tr>)}</tbody></table>
      <div className="readout" aria-live="polite"><span>kans om te winnen <b className={p > 0.76 ? 'r' : 'bl'}>{q ? '85,4%' : pct(p)}</b></span>{res !== null && <span>gewonnen <b>{res}</b> van 1000</span>}</div>
      <div className="seg"><button onClick={play}>Speel 1000 rondes</button></div>
    </Frame>
  );
}

const BOXES = [[0, 0], [1, 1], [0, 1], [1, 0]];
/** Zijn de twee kanten gelijk? Gewoon vragen kost twee keer, een quantumvraag één keer. */
export function DeutschBox() {
  const [i, setI] = useState(2);
  const [mode, setMode] = useState<'gewoon' | 'quantum'>('gewoon');
  const [asked, setAsked] = useState<number[]>([]);
  const [k, setK] = useState(0);
  const [open, setOpen] = useState(false);
  const f = BOXES[i], sg = f.map((x) => (x ? -1 : 1)), v = [[1, 0], [S, S], [S * sg[0], S * sg[1]], [(sg[0] + sg[1]) / 2, (sg[0] - sg[1]) / 2]][k], same = f[0] === f[1];
  const T = ['Begin met een 0.', 'H: beide vragen krijgen evenveel gewicht.', 'De doos. Waar het antwoord 1 is, komt een minteken. Dit is de enige vraag.', <>Nog een H. Je meet nu zeker een <b style={{ color: same ? 'var(--blue)' : 'var(--red)' }}>{same ? 0 : 1}</b>: de antwoorden zijn <b>{same ? 'gelijk' : 'verschillend'}</b>.</>];
  const clear = () => { setAsked([]); setK(0); setOpen(false); };
  return (
    <Frame caption="In de doos zit een van de vier mogelijke regels. Geeft hij op 0 en op 1 hetzelfde antwoord?">
      <Seg options={[{ v: 'gewoon', label: 'gewoon vragen' }, { v: 'quantum', label: 'quantumvraag' }]} value={mode} onChange={(m) => { setMode(m); clear(); }} />
      <div style={{ background: 'var(--ink)', color: 'var(--paper)', borderRadius: 12, padding: 12, textAlign: 'center', margin: '12px 0', ...mono, fontSize: 15 }}>{[0, 1].map((x) => <span key={x} style={{ margin: '0 10px' }}>{x} → {open || (mode === 'gewoon' && asked.includes(x)) ? f[x] : '?'}</span>)}</div>
      {mode === 'gewoon' ? <>
        <Say>{asked.length === 0 ? 'Nog niets gevraagd.' : asked.length === 1 ? 'Eén antwoord. Het andere kan nog 0 of 1 zijn.' : <>Twee vragen gesteld. De antwoorden zijn <b>{same ? 'gelijk' : 'verschillend'}</b>.</>}</Say>
        <div className="seg">{[0, 1].map((x) => <button key={x} disabled={asked.includes(x)} onClick={() => setAsked([...asked, x])}>Vraag {x}</button>)}</div></> : <>
        <svg className="fig" width={200} height={150} role="img" aria-label={`Getallen ${nl(v[0])} en ${nl(v[1])}`} style={{ width: 200, margin: '0 auto' }}><line x1={10} x2={190} y1={70} y2={70} stroke="var(--ink-3)" strokeWidth={2} />{v.map((x, j) => <g key={j}><rect x={30 + j * 84} y={x >= 0 ? 70 - x * 48 : 70} width={56} height={Math.abs(x) * 48} fill={j ? 'var(--red)' : 'var(--blue)'} /><text x={58 + j * 84} y={x >= 0 ? 64 - x * 48 : 85 - x * 48} textAnchor="middle" fontSize={13} style={mono}>{nl(x)}</text><text x={58 + j * 84} y={146} textAnchor="middle" fontSize={16} fontWeight={700}>{j}</text></g>)}</svg>
        <Say>{T[k]}</Say><div className="readout"><span>vragen gesteld <b className="r">{k >= 2 ? 1 : 0}</b></span></div>
        <div className="seg"><button disabled={k > 2} onClick={() => setK(k + 1)}>Volgende stap</button><button disabled={!k} onClick={() => setK(0)}>Terug naar het begin</button></div></>}
      <div className="seg" style={{ marginTop: 8 }}><button aria-pressed={open} onClick={() => setOpen(!open)}>{open ? 'Doe de doos dicht' : 'Kijk in de doos'}</button><button onClick={() => { setI((i + 1 + Math.floor(Math.random() * 3)) % 4); clear(); }}>Nieuwe doos</button></div>
    </Frame>
  );
}

/** Grover: het doel omdraaien, en dan spiegelen om het gemiddelde. */
export function GroverBars({ n0 = 16 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [N, setN] = useState(n0);
  const [st, setSt] = useState({ a: 1 / Math.sqrt(n0), b: 1 / Math.sqrt(n0), half: false, k: 0 });
  const W = Math.min(w, 440), H = 190, t = Math.floor(N * 0.6), bw = (W - 12) / N, mean = (st.a + (N - 1) * st.b) / N, Y = (x: number) => 104 - x * 84, p = st.a * st.a;
  const start = (n: number) => { setN(n); setSt({ a: 1 / Math.sqrt(n), b: 1 / Math.sqrt(n), half: false, k: 0 }); };
  const mirror = (s: typeof st) => { const g = (s.a + (N - 1) * s.b) / N; return { a: 2 * g - s.a, b: 2 * g - s.b, half: false, k: s.k + 1 }; }, turn = (s: typeof st) => ({ ...s, a: -s.a, half: true });
  return (
    <Frame caption="Elke staaf is een doosje. Rood is het doosje met de naald. De stippellijn is het gemiddelde.">
      <Seg options={[4, 16, 64].map((v) => ({ v, label: `${v} doosjes` }))} value={N} onChange={start} />
      <div ref={ref}><svg className="fig" width={W} height={H} role="img" aria-label={`Doel ${nl(st.a)}, de rest ${nl(st.b)}`} style={{ width: W }}>
        <line x1={0} x2={W} y1={Y(0)} y2={Y(0)} stroke="var(--ink-3)" strokeWidth={1.5} />
        {Array.from({ length: N }, (_, i) => { const x = i === t ? st.a : st.b; return <rect key={i} x={6 + i * bw + bw * 0.12} y={Math.min(Y(x), Y(0))} width={bw * 0.76} height={Math.max(1, Math.abs(Y(x) - Y(0)))} fill={i === t ? 'var(--red)' : 'var(--blue)'} />; })}
        <line x1={0} x2={W} y1={Y(mean)} y2={Y(mean)} stroke="var(--warn)" strokeWidth={2.5} strokeDasharray="6 4" />
      </svg></div>
      <div className="readout" aria-live="polite"><span>rondes <b>{st.k}</b></span><span>naald <b className="r">{nl(st.a)}</b></span><span>de rest <b className="bl">{nl(st.b)}</b></span><span>kans op de naald <b className="r">{pct(p)}</b></span></div>
      <div className="seg"><button disabled={st.half} onClick={() => setSt(turn(st))}>1. Draai het teken om</button><button disabled={!st.half} onClick={() => setSt(mirror(st))}>2. Spiegel om het gemiddelde</button><button disabled={st.half} onClick={() => setSt(mirror(turn(st)))}>Hele ronde</button><button onClick={() => start(N)}>Opnieuw</button></div>
    </Frame>
  );
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const PQ: Record<number, number[]> = Object.fromEntries([15, 21, 35].map((n) => [n, Array.from({ length: n - 3 }, (_, i) => i + 2).filter((a) => gcd(a, n) === 1)]));
/** Het ritme van de resten verraadt de factoren. */
export function RemainderRhythm({ n0 = 15, a0 = 7 }: { n0?: number; a0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [j, setJ] = useState(PQ[n0].indexOf(a0));
  const a = PQ[n][j], M = 25, val: number[] = [1]; for (let i = 1; i < M; i++) val.push((val[i - 1] * a) % n);
  const r = val.indexOf(1, 1), half = r % 2 ? 0 : val[r / 2], useless = r % 2 === 1 || half === n - 1, W = Math.min(w, 440), H = 170, bw = (W - 10) / M, Y = (v: number) => 140 - (v / n) * 128;
  return (
    <Frame caption="Hoogte: de rest van a tot de macht x, na delen door N. Elke kleurwissel is een nieuw rondje.">
      <Seg options={[15, 21, 35].map((v) => ({ v, label: `N = ${v}` }))} value={n} onChange={(v) => { setN(v); setJ(0); }} />
      <div style={{ marginTop: 12 }}><Slider id="rr-a" label="kies het getal a" value={j} min={0} max={PQ[n].length - 1} step={1} onChange={setJ} show={String(a)} /></div>
      <div ref={ref}><svg className="fig" width={W} height={H} role="img" aria-label={`Resten: ${val.slice(0, r + 1).join(', ')}`} style={{ width: W }}><line x1={0} x2={W} y1={140} y2={140} stroke="var(--ink-3)" />{val.map((v, x) => <g key={x}><rect x={5 + x * bw + 1} y={Y(v)} width={bw - 2} height={140 - Y(v)} fill={Math.floor(x / r) % 2 ? 'var(--warn)' : 'var(--blue)'} />{x % 5 === 0 && <text x={5 + (x + 0.5) * bw} y={157} textAnchor="middle" fontSize={11.5} style={mono}>{x}</text>}</g>)}</svg></div>
      <Say bad={useless}>De resten zijn 1, {val.slice(1, Math.min(r, 5)).join(', ')}{r > 5 ? ', …' : ''}, en na <b>{r}</b> stappen weer 1. {r % 2 ? 'Een oneven aantal: kies een andere a.' : half === n - 1 ? <>Halverwege staat {half}, dat is N − 1. Dan lukt het niet: kies een andere a.</> : <>Halverwege staat <b>{half}</b>. Met {half - 1} en {half + 1} vind je de factoren <b>{gcd(half - 1, n)}</b> en <b>{gcd(half + 1, n)}</b>.</>}</Say>
    </Frame>
  );
}
