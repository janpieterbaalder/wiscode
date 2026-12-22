import { useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Hoe taalmodellen werken.

const nl = (x: number, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
const pct = (x: number) => (x > 0 && x < 0.005 ? '<1%' : `${Math.round(100 * x)}%`);
const mono: CSSProperties = { fontFamily: 'var(--mono)', fontVariantLigatures: 'none' };
const Say = ({ children, bad = false }: { children: ReactNode; bad?: boolean }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: `4px solid ${bad ? 'var(--red)' : 'var(--blue)'}`, margin: '10px 0', fontSize: 14.5 }}>{children}</div>;
const press = (f: () => void) => ({ role: 'button', tabIndex: 0, onClick: f, onKeyDown: (e: { key: string; preventDefault: () => void }) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }, style: { cursor: 'pointer' } as CSSProperties });
const softmax = (s: number[], t = 1) => { const m = Math.max(...s), e = s.map((x) => Math.exp((x - m) / t)), sum = e.reduce((a, b) => a + b, 0); return e.map((x) => x / sum); };
const pickFrom = (p: number[]) => { let r = Math.random() * p.reduce((a, b) => a + b, 0); for (let i = 0; i < p.length; i++) { r -= p[i]; if (r < 0) return i; } return p.length - 1; };
const Bar = ({ label, p, note, color = 'var(--blue)', dim = false, onClick }: { label: ReactNode; p: number; note?: ReactNode; color?: string; dim?: boolean; onClick?: () => void }) => {
  const inner = <><span style={{ textAlign: 'left', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span><span style={{ height: 14, background: 'var(--paper-3)', borderRadius: 4, overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${100 * p}%`, background: color }} /></span><span style={{ ...mono, textAlign: 'right', fontSize: 13 }}>{note ?? pct(p)}</span></>;
  const st: CSSProperties = { display: 'grid', gridTemplateColumns: '92px 1fr 74px', gap: 8, alignItems: 'center', width: '100%', fontSize: 14, opacity: dim ? 0.4 : 1, minHeight: onClick ? 36 : 26, color: 'var(--ink)' };
  return onClick ? <button onClick={onClick} style={{ ...st, font: 'inherit', fontSize: 14, background: 'none', border: 0, padding: '0 2px', cursor: 'pointer' }}>{inner}</button> : <div style={st}>{inner}</div>;
};

// ---------- tellen ----------

const LINES = ['de kat zit op de mat', 'de hond zit in de tuin', 'de kat slaapt op de bank', 'de hond slaapt in de mand', 'de kat drinkt melk', 'de hond drinkt water', 'de muis zit in de tuin', 'de kat ziet de muis', 'de hond ziet de kat', 'de muis eet kaas', 'de kat eet de muis', 'een kat drinkt geen water'];
type Counts = Map<string, Map<string, number>>;
function countNext(lines: string[], n: number, pad = false): Counts {
  const m: Counts = new Map();
  for (const l of lines) {
    const w = [...(pad ? Array<string>(n).fill('<') : []), ...l.split(' '), '.'];
    for (let i = n; i < w.length; i++) { const k = w.slice(i - n, i).join(' '), r = m.get(k) ?? new Map<string, number>(); r.set(w[i], (r.get(w[i]) ?? 0) + 1); m.set(k, r); }
  }
  return m;
}

/** Tel wat er na een woord komt, en schrijf daarmee een zin. */
export function NextWord({ n0 = 1 }: { n0?: 1 | 2 }) {
  const [n, setN] = useState<number>(n0);
  const [s, setS] = useState(['de', 'kat']);
  const [open, setOpen] = useState(false);
  const c = useMemo(() => countNext(LINES, n), [n]);
  const key = s.slice(-n), end = s[s.length - 1] === '.', row = end ? [] : [...(c.get(key.join(' ')) ?? new Map<string, number>())].sort((a, b) => b[1] - a[1]), sum = row.reduce((a, r) => a + r[1], 0);
  const add = (w: string) => { if (s.length < 24) setS([...s, w]); };
  return (
    <Frame caption="Een punt betekent: hier hield de zin op. Tik op een woord om het zelf te kiezen, of laat het lot beslissen.">
      <Seg options={[{ v: 1, label: 'kijkt 1 woord terug' }, { v: 2, label: 'kijkt 2 woorden terug' }]} value={n} onChange={(v) => { setN(v); setS(['de', 'kat']); }} />
      <div className="seg" style={{ marginTop: 8 }}><button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Verberg' : 'Toon'} de {LINES.length} zinnen die het model kent</button></div>
      {open && <div style={{ columns: '150px 2', fontSize: 13, background: 'var(--paper)', borderRadius: 10, padding: 10, marginTop: 8 }}>{LINES.map((l) => <div key={l} style={{ breakInside: 'avoid' }}>{l}.</div>)}</div>}
      <div aria-live="polite" style={{ background: 'var(--paper)', borderRadius: 10, padding: '10px 12px', margin: '10px 0', fontSize: 16, minHeight: 68 }}>{s.map((w, i) => <span key={i} style={{ background: !end && i >= s.length - n ? 'var(--blue-fill)' : 'none', borderRadius: 4, padding: '1px 3px', fontWeight: !end && i >= s.length - n ? 700 : 400 }}>{w}{' '}</span>)}</div>
      <div className="seg"><button disabled={end || !row.length} onClick={() => add(row[pickFrom(row.map((r) => r[1]))][0])}>Laat het lot kiezen</button><button disabled={end || !row.length} onClick={() => add(row[0][0])}>Neem de vaakste</button><button onClick={() => setS(['de', 'kat'])}>Opnieuw</button></div>
      {end ? <Say>De zin is klaar.{LINES.includes(s.slice(0, -1).join(' ')) ? ' Deze stond letterlijk in de voorbeelden.' : <> <b>Deze zin stond nergens in de voorbeelden.</b></>}</Say> : <div style={{ minHeight: 252, marginTop: 10 }}><div style={{ fontSize: 13.5, marginBottom: 4 }}>Na <b>{key.join(' ')}</b> kwam ({sum} keer geteld):</div>{row.map(([w, k]) => <Bar key={w} label={w} p={k / sum} note={`${k} van ${sum}`} onClick={() => add(w)} />)}</div>}
    </Frame>
  );
}

// ---------- tokens ----------

const WORDS: [string, number][] = [['lopen', 8], ['loper', 3], ['lopend', 4], ['werken', 7], ['werker', 3], ['werkend', 2], ['fietsen', 5], ['fietser', 4]];
const glue = (s: string[], a: string, b: string) => { const o: string[] = []; for (let i = 0; i < s.length; i++) if (s[i] === a && s[i + 1] === b) { o.push(a + b); i++; } else o.push(s[i]); return o; };
const MERGES = (() => {
  let st = WORDS.map(([w]) => [...w]); const out: { a: string; b: string; n: number }[] = [];
  for (;;) {
    const c = new Map<string, number>();
    st.forEach((s, i) => s.slice(1).forEach((b, j) => { const k = `${s[j]} ${b}`; c.set(k, (c.get(k) ?? 0) + WORDS[i][1]); }));
    const best = [...c].reduce<[string, number]>((x, y) => (y[1] > x[1] ? y : x), ['', 0]);
    if (best[1] < 2) return out;
    const [a, b] = best[0].split(' '); out.push({ a, b, n: best[1] }); st = st.map((s) => glue(s, a, b));
  }
})();
const cut = (w: string, k: number) => MERGES.slice(0, k).reduce((s, m) => glue(s, m.a, m.b), [...w]);
const Pieces = ({ p, hot }: { p: string[]; hot?: string }) => <span style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 3 }}>{p.map((t, i) => <span key={i} style={{ ...mono, fontSize: 14, padding: '1px 5px', borderRadius: 5, border: `1.5px solid ${t === hot ? 'var(--red)' : t.length > 1 ? 'var(--blue)' : 'var(--line)'}`, background: t.length > 1 ? 'var(--blue-fill)' : 'var(--paper)', fontWeight: t === hot ? 700 : 500 }}>{t}</span>)}</span>;

/** Plak steeds het vaakste paar aan elkaar. */
export function TokenMerge({ k0 = 0 }: { k0?: number }) {
  const [k, setK] = useState(k0);
  const [txt, setTxt] = useState('fietsend');
  const cuts = WORDS.map(([w]) => cut(w, k)), last = k ? MERGES[k - 1] : null, letters = new Set(WORDS.flatMap(([w]) => [...w])).size;
  const total = cuts.reduce((a, s, i) => a + s.length * WORDS[i][1], 0), mine = txt.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6).map((w) => cut(w, k));
  return (
    <Frame caption="Achter elk woord staat hoe vaak het in de tekst voorkomt. Bij elke stap wordt het paar dat het vaakst naast elkaar staat, één nieuw token.">
      <div style={{ display: 'grid', gap: 4 }}>{WORDS.map(([w, n], i) => <div key={w} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 27 }}><Pieces p={cuts[i]} hot={last ? last.a + last.b : undefined} /><span style={{ ...mono, fontSize: 13, color: 'var(--ink-3)' }}>{n}×</span></div>)}</div>
      <Say>{last ? <>Stap {k}: <b style={mono}>{last.a}</b> en <b style={mono}>{last.b}</b> stonden {last.n} keer naast elkaar. Nieuw token: <b style={mono}>{last.a + last.b}</b>.</> : 'Alles staat nog in losse letters.'}</Say>
      <div className="readout" aria-live="polite"><span>tokens in de tekst <b className="r">{total}</b></span><span>tokens in de lijst <b className="bl">{letters + k}</b></span></div>
      <div className="seg"><button disabled={k >= MERGES.length} onClick={() => setK(k + 1)}>Plak het vaakste paar</button><button disabled={!k} onClick={() => setK(k - 1)}>Terug</button><button onClick={() => setK(0)}>Opnieuw</button></div>
      <label htmlFor="tok-in" style={{ display: 'block', fontSize: 13, fontWeight: 600, margin: '14px 0 4px' }}>een woord dat er niet bij stond</label>
      <input id="tok-in" className="input" value={txt} maxLength={40} autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(e) => setTxt(e.target.value)} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, minHeight: 34, marginTop: 8 }} aria-live="polite">{mine.map((p, i) => <Pieces key={i} p={p} />)}</div>
    </Frame>
  );
}

// ---------- woorden als punten ----------

const MAPS: Record<string, { w: Record<string, [number, number]>; ax: [string, string]; start: [string, string, string] }> = {
  mensen: { ax: ['man  →  vrouw', 'gewoon  →  koninklijk'], start: ['man', 'koning', 'vrouw'], w: { man: [1.2, 1.1], vrouw: [4.2, 1.3], koning: [1.4, 4.6], koningin: [4.5, 4.7], jongen: [0.9, 0.3], meisje: [4, 0.4], prins: [0.5, 3.5], prinses: [3.5, 3.6] } },
  landen: { ax: ['', 'land  →  hoofdstad'], start: ['Frankrijk', 'Parijs', 'Italië'], w: { Frankrijk: [0.8, 1], Parijs: [1.2, 4.1], Duitsland: [2.3, 0.6], Berlijn: [2.5, 3.8], Italië: [3.5, 1.2], Rome: [4, 4.4], Spanje: [4.8, 0.5], Madrid: [5.1, 3.4] } },
};

/** Een stap van het ene woord naar het andere, en dezelfde stap ergens anders. */
export function WordMap({ m0 = 'mensen' }: { m0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [id, setId] = useState(m0);
  const [sel, setSel] = useState<string[]>(MAPS[m0].start);
  const M = MAPS[id], W = Math.min(w, 440), H = 330, X = (x: number) => 34 + (x / 5.8) * (W - 62), Y = (y: number) => H - 40 - (y / 5.2) * (H - 70);
  const [a, b, c] = sel.map((n) => M.w[n]), goal = sel.length === 3 ? [c[0] + b[0] - a[0], c[1] + b[1] - a[1]] : null;
  const near = goal && Object.keys(M.w).filter((n) => !sel.includes(n)).reduce((x, y) => (Math.hypot(M.w[y][0] - goal[0], M.w[y][1] - goal[1]) < Math.hypot(M.w[x][0] - goal[0], M.w[x][1] - goal[1]) ? y : x));
  const line = (p: number[], q: number[], color: string, dash?: string) => { const x1 = X(p[0]), y1 = Y(p[1]), x2 = X(q[0]), y2 = Y(q[1]), L = Math.hypot(x2 - x1, y2 - y1) || 1, u = (x2 - x1) / L, v = (y2 - y1) / L, ex = x2 - u * 9, ey = y2 - v * 9; return <g><line x1={x1 + u * 8} y1={y1 + v * 8} x2={ex} y2={ey} stroke={color} strokeWidth={3} strokeDasharray={dash} /><path d={`M${ex} ${ey}l${-u * 10 - v * 5.5} ${-v * 10 + u * 5.5}l${v * 11} ${-u * 11}z`} fill={color} /></g>; };
  const tap = (n: string) => setSel(sel.length === 3 || sel.includes(n) ? [n] : [...sel, n]);
  return (
    <Frame caption="De plekken zijn hier met de hand gekozen, zodat het op een plat vlak past. Echte modellen leren ze zelf, met honderden getallen per woord.">
      <Seg options={[{ v: 'mensen', label: 'mensen' }, { v: 'landen', label: 'landen' }]} value={id} onChange={(v) => { setId(v); setSel(MAPS[v].start); }} />
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="group" aria-label="Woorden als punten" style={{ width: W }}>
          <path d={`M22 12V${H - 24}H${W - 8}`} fill="none" stroke="var(--line)" strokeWidth={2} />
          <text x={W - 10} y={H - 8} textAnchor="end" fontSize={11.5} style={{ fill: 'var(--ink-3)' }}>{M.ax[0]}</text>
          <text transform={`translate(13 ${H - 34}) rotate(-90)`} fontSize={11.5} style={{ fill: 'var(--ink-3)' }}>{M.ax[1]}</text>
          {sel.length > 1 && line(a, b, 'var(--red)')}{goal && line(c, goal, 'var(--red)', '6 5')}
          {goal && <circle cx={X(goal[0])} cy={Y(goal[1])} r={15} fill="none" stroke="var(--red)" strokeWidth={2} strokeDasharray="4 3" />}
          {Object.entries(M.w).map(([n, [x, y]]) => { const i = sel.indexOf(n), hit = n === near; return <g key={n} {...press(() => tap(n))} aria-label={n} aria-pressed={i >= 0}><circle cx={X(x)} cy={Y(y)} r={22} fill="transparent" /><circle cx={X(x)} cy={Y(y)} r={6.5} fill={i >= 0 ? 'var(--red)' : hit ? 'var(--blue)' : 'var(--ink)'} /><text x={X(x)} y={Y(y) + (y < 1.4 ? 20 : hit ? -22 : -12)} textAnchor="middle" fontSize={13} fontWeight={i >= 0 || hit ? 700 : 500}>{n}</text></g>; })}
        </svg>
      </div>
      <Say>{goal ? <><b>{sel[1]} − {sel[0]} + {sel[2]}</b> komt uit bij <b style={{ color: 'var(--blue)' }}>{near}</b>.<br />Tik drie nieuwe woorden aan.</> : sel.length === 1 ? <>Stap van <b>{sel[0]}</b> naar… tik een tweede woord aan.</> : <>De stap van <b>{sel[0]}</b> naar <b>{sel[1]}</b>. Tik nu aan waar je dezelfde stap wilt zetten.</>}</Say>
    </Frame>
  );
}

// ---------- attention ----------

const VEC: Record<string, [number, number]> = { ik: [0.2, 0.2], bracht: [0.4, 0.1], geld: [3, 0], naar: [0.1, 0.1], de: [0.1, 0.1], bank: [1.5, 1.5], zat: [0, 2.4], buiten: [0.1, 1.4], op: [0.1, 0.3], van: [0.1, 0.1], het: [0.1, 0.1], kocht: [0.9, 0.4], een: [0.1, 0.1] };
const SENT = ['ik bracht geld naar de bank', 'ik zat buiten op de bank', 'van het geld kocht ik een bank'];

/** Elk woord kijkt terug, en neemt iets mee van de woorden waar het op let. */
export function LookBack({ s0 = 0 }: { s0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [s, setS] = useState(s0);
  const [i, setI] = useState(SENT[s0].split(' ').length - 1);
  const words = SENT[s].split(' '), q = VEC[words[i]], ws = softmax(words.slice(0, i + 1).map((x) => q[0] * VEC[x][0] + q[1] * VEC[x][1]));
  const out = [0, 1].map((j) => ws.reduce((a, p, k) => a + p * VEC[words[k]][j], 0));
  const W = Math.min(w, 400), H = 200, X = (x: number) => 30 + (x / 3.3) * (W - 80), Y = (y: number) => H - 30 - (y / 2.7) * (H - 56);
  const seen = [...new Set(words.slice(0, i + 1))].filter((x) => Math.hypot(...VEC[x]) > 1 || x === words[i]);
  return (
    <Frame caption="De plekken van de woorden zijn verzonnen, het rekenwerk is echt: vermenigvuldigen, optellen, softmax, gemiddelde. Een woord mag alleen terugkijken, nooit vooruit.">
      <Seg options={SENT.map((_, k) => ({ v: k, label: `zin ${k + 1}` }))} value={s} onChange={(v) => { setS(v); setI(SENT[v].split(' ').length - 1); }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '12px 0 4px' }}>{words.map((x, k) => { const p = k <= i ? ws[k] : 0; return <button key={k} aria-pressed={k === i} onClick={() => setI(k)} style={{ position: 'relative', overflow: 'hidden', font: 'inherit', fontSize: 15.5, fontWeight: k === i ? 700 : 500, minHeight: 54, minWidth: 44, padding: '3px 9px', borderRadius: 9, color: 'var(--ink)', background: 'var(--paper)', border: `2.5px solid ${k === i ? 'var(--red)' : 'var(--line)'}`, opacity: k > i ? 0.4 : 1, cursor: 'pointer' }}><span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: `${100 * p}%`, background: 'var(--blue-fill)' }} /><span style={{ position: 'relative' }}>{x}<span style={{ ...mono, display: 'block', fontSize: 11.5, fontWeight: 500 }}>{k > i ? '–' : pct(p)}</span></span></button>; })}</div>
      <div style={{ fontSize: 13.5, margin: '4px 0' }}>Waar let <b style={{ color: 'var(--red)' }}>{words[i]}</b> op? Tik op een ander woord.</div>
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${words[i]} schuift van ${nl(q[0], 1)}, ${nl(q[1], 1)} naar ${nl(out[0], 1)}, ${nl(out[1], 1)}`} style={{ width: W }}>
          <path d={`M20 8V${H - 20}H${W - 6}`} fill="none" stroke="var(--line)" strokeWidth={2} /><text x={W - 8} y={H - 6} textAnchor="end" fontSize={11.5} style={{ fill: 'var(--ink-3)' }}>heeft met geld te maken →</text><text transform={`translate(12 ${H - 24}) rotate(-90)`} fontSize={11.5} style={{ fill: 'var(--ink-3)' }}>met zitten te maken →</text>
          {seen.map((x) => { const [a, b] = VEC[x], me = x === words[i]; return <g key={x}><circle cx={X(a)} cy={Y(b)} r={me ? 8 : 5.5} fill={me ? 'none' : 'var(--blue)'} stroke={me ? 'var(--red)' : 'none'} strokeWidth={2.5} /><text x={X(a) + 10} y={Y(b) - 8} fontSize={13}>{x}{me ? ' (eerst)' : ''}</text></g>; })}
          <line x1={X(q[0])} y1={Y(q[1])} x2={X(out[0])} y2={Y(out[1])} stroke="var(--red)" strokeWidth={2.5} strokeDasharray="4 4" /><circle cx={X(out[0])} cy={Y(out[1])} r={8} fill="var(--red)" />
        </svg>
      </div>
    </Frame>
  );
}

/** Van scores naar gewichten. */
export function SoftmaxBars() {
  const [s, setS] = useState([2, 1, 0]);
  const e = s.map(Math.exp), sum = e.reduce((a, b) => a + b, 0), names = ['A', 'B', 'C'];
  return (
    <Frame caption={<>Eerst elke score in de macht van e, dan delen door het totaal. Alles is positief, en samen precies 1.</>}>
      <div className="controls">{names.map((n, i) => <Slider key={n} id={`sm-${n}`} label={`score ${n}`} value={s[i]} min={-3} max={5} step={0.5} onChange={(v) => setS(s.map((x, j) => (j === i ? v : x)))} show={nl(s[i], 1)} />)}</div>
      <table style={{ ...mono, width: '100%', fontSize: 13.5, margin: '10px 0', textAlign: 'right' }}><thead><tr><th style={{ textAlign: 'left' }} /><th>score</th><th>e-macht</th><th>gewicht</th></tr></thead><tbody>{names.map((n, i) => <tr key={n}><td style={{ textAlign: 'left', fontWeight: 700 }}>{n}</td><td>{nl(s[i], 1)}</td><td>{nl(e[i])}</td><td><b>{nl(e[i] / sum)}</b></td></tr>)}</tbody></table>
      {names.map((n, i) => <Bar key={n} label={n} p={e[i] / sum} color={i ? (i === 1 ? 'var(--red)' : 'var(--warn)') : 'var(--blue)'} />)}
    </Frame>
  );
}

// ---------- de transformer ----------

const FLOW: { t: string; d: ReactNode }[] = [
  { t: 'Tokens', d: 'De tekst is geknipt in vijf tokens.' },
  { t: 'Vectoren', d: 'Elk token wordt een rijtje getallen: zijn plek op de kaart. Er komt een beetje bij voor zijn plaats in de zin.' },
  { t: 'Rondkijken', d: <><b>Attention.</b> Elk token haalt iets op bij de tokens ervoor. De rijtjes veranderen.</> },
  { t: 'Nadenken', d: <><b>Een klein netwerk.</b> Elk token werkt zijn eigen rijtje bij, los van de anderen.</> },
  { t: 'Nog een laag', d: 'Weer rondkijken en weer nadenken, met andere gewichten. In het echt tientallen lagen.' },
  { t: 'Scores', d: 'Alleen het laatste rijtje telt nu. Het wordt vergeleken met alle tokens uit de lijst.' },
  { t: 'Kansen', d: 'Softmax maakt van de scores kansen. Er wordt één token gekozen, en dat plakken we erachter. Dan begint alles opnieuw.' },
];
const wave = (a: number, b: number, c: number) => 0.5 + 0.45 * Math.sin(a * 2.3 + b * 1.7 + c * 2.9 + a * b * 0.8);

/** De weg van een zin door het model. */
export function TransformerFlow() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(0);
  const T = ['de', 'kat', 'zit', 'op', 'de'], W = Math.min(w, 420), H = 226, cw = W / 5, look = k === 2 || k === 4, think = k === 3 || k === 4, state = Math.min(k, 4), out: [string, number][] = [['mat', 0.52], ['bank', 0.29], ['stoel', 0.13], ['maan', 0.01]];
  return (
    <Frame caption="De route is echt, de staafjes en de kansen zijn verzonnen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Stap ${k + 1}: ${FLOW[k].t}`} style={{ width: W }}>
          {T.map((t, i) => { const x = (i + 0.5) * cw, off = k >= 5 && i < 4; return <g key={i} opacity={off ? 0.3 : 1}>
            <rect x={x - cw * 0.4} y={186} width={cw * 0.8} height={30} rx={7} fill="var(--paper)" stroke="var(--ink-3)" strokeWidth={1.5} /><text x={x} y={206} textAnchor="middle" fontSize={14.5} fontWeight={600}>{t}</text>
            {k > 0 && <><rect x={x - 23} y={104} width={46} height={62} rx={7} fill={think ? 'var(--blue-fill)' : 'var(--paper)'} stroke={k >= 5 && i === 4 ? 'var(--red)' : 'var(--blue)'} strokeWidth={2.5} />{[0, 1, 2, 3].map((j) => { const h = 50 * wave(i + (t === 'de' && k < 2 ? 0 : i) + 1, j + 1, state); return <rect key={j} x={x - 17 + j * 9} y={160 - h} width={6} height={h} fill="var(--ink)" />; })}<line x1={x} x2={x} y1={168} y2={184} stroke="var(--ink-3)" strokeWidth={2} /></>}
          </g>; })}
          {look && T.flatMap((_, i) => T.slice(0, i).map((_, j) => { const a = (i + 0.5) * cw, b = (j + 0.5) * cw; return <path key={`${i}-${j}`} d={`M${a} 100Q${(a + b) / 2} ${92 - (i - j) * 20} ${b} 100`} fill="none" stroke="var(--red)" strokeWidth={1 + 3.5 * wave(i + 2, j + 3, k)} opacity={0.35 + 0.6 * wave(i + 2, j + 3, k)} />; }))}
          {k >= 5 && <path d={`M${4.5 * cw} 100V84`} stroke="var(--red)" strokeWidth={3} />}
          {k === 5 && <text x={W - 6} y={74} textAnchor="end" fontSize={13.5} fontWeight={600}>mat 7,1 · bank 6,5 · stoel 5,7 · maan 3,2 · …</text>}
          {k === 6 && out.map(([t, p], i) => <g key={t}><text x={W - 6} y={18 + i * 19} textAnchor="end" fontSize={13.5} fontWeight={i ? 500 : 700}>{t} {pct(p)}</text><rect x={W - 92 - p * 150} y={8 + i * 19} width={Math.max(2, p * 150)} height={12} rx={3} fill={i ? 'var(--blue)' : 'var(--red)'} /></g>)}
        </svg>
      </div>
      <Say><b>{k + 1}. {FLOW[k].t}.</b> {FLOW[k].d}</Say>
      <div className="seg"><button disabled={k >= FLOW.length - 1} onClick={() => setK(k + 1)}>Volgende stap</button><button disabled={!k} onClick={() => setK(k - 1)}>Terug</button><button onClick={() => setK(0)}>Opnieuw</button></div>
    </Frame>
  );
}

const WIDTHS = [64, 128, 256, 512, 768, 1024, 2048, 4096, 8192, 12288];
const big = (x: number) => (x >= 1e9 ? `${nl(x / 1e9, x >= 1e11 ? 0 : 1)} miljard` : x >= 1e6 ? `${nl(x / 1e6, x >= 1e8 ? 0 : 1)} miljoen` : `${Math.round(x / 1e3)} duizend`);

/** Hoeveel getallen heeft een model? */
export function ParamCount() {
  const [d, setD] = useState(4);
  const [l, setL] = useState(12);
  const V = 50000, D = WIDTHS[d], emb = V * D, blocks = 12 * l * D * D, all = emb + blocks, km = (all / 5000) * 1e-7;
  return (
    <Frame caption="Met 50 000 tokens in de lijst. Een laag telt ongeveer 12 × breedte × breedte getallen. Eén kant van een vel papier, 5000 getallen per vel.">
      <div className="controls"><Slider id="par-d" label="breedte (getallen per token)" value={d} min={0} max={WIDTHS.length - 1} step={1} onChange={setD} show={String(D)} /><Slider id="par-l" label="lagen" value={l} min={1} max={100} step={1} onChange={setL} show={String(l)} /></div>
      <div style={{ display: 'flex', height: 26, borderRadius: 6, overflow: 'hidden', margin: '12px 0 6px' }} aria-hidden="true"><span style={{ width: `${(100 * emb) / all}%`, background: 'var(--warn)' }} /><span style={{ flex: 1, background: 'var(--blue)' }} /></div>
      <div className="readout" aria-live="polite"><span>woordenlijst <b>{big(emb)}</b></span><span>lagen <b className="bl">{big(blocks)}</b></span><span>samen <b className="r">{big(all)}</b></span></div>
      <Say>Uitgeprint op papier: een stapel van <b>{km >= 1 ? `${nl(km, 1)} km` : km >= 1e-3 ? `${nl(km * 1e3, km >= 0.1 ? 0 : 1)} meter` : `${nl(km * 1e5, 0)} cm`}</b> hoog.</Say>
      <div className="seg"><button onClick={() => { setD(4); setL(12); }}>Een klein model uit 2019</button><button onClick={() => { setD(9); setL(96); }}>Een groot model uit 2020</button></div>
    </Frame>
  );
}

// ---------- kiezen ----------

const TOPS: [string, number][] = [['kaas', 4], ['pindakaas', 3.2], ['hagelslag', 2.5], ['sla', 1.5], ['zand', 0]];

/** Temperatuur: hoe avontuurlijk kiest het model? */
export function Temperature({ cutoff = false }: { cutoff?: boolean }) {
  const [t, setT] = useState(1);
  const [top, setTop] = useState(1);
  const [got, setGot] = useState<number[]>([]);
  const p = softmax(TOPS.map((x) => x[1]), t);
  let run = 0; const keep = p.map((x) => { const k = run < top - 1e-9; run += x; return k; }), kept = p.reduce((a, x, i) => a + (keep[i] ? x : 0), 0), f = p.map((x, i) => (keep[i] ? x / kept : 0));
  const draw = () => setGot(Array.from({ length: 20 }, () => pickFrom(f)));
  return (
    <Frame caption="De scores staan vast. De temperatuur bepaalt alleen hoe groot de verschillen worden.">
      <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>Op mijn boterham doe ik graag …</div>
      {TOPS.map(([n], i) => <Bar key={n} label={n} p={f[i]} dim={!keep[i]} color={i === 4 ? 'var(--red)' : 'var(--blue)'} note={keep[i] ? undefined : 'weg'} />)}
      <div className="controls"><Slider id="temp-t" label="temperatuur" value={t} min={0.1} max={5} step={0.1} onChange={(v) => { setT(v); setGot([]); }} show={nl(t, 1)} />{cutoff && <Slider id="temp-p" label="houd samen minstens" value={top} min={0.1} max={1} step={0.05} onChange={(v) => { setTop(v); setGot([]); }} show={`${Math.round(100 * top)}%`} />}</div>
      <div className="seg"><button onClick={draw}>Vul de zin 20 keer aan</button></div>
      <div className="readout" aria-live="polite" style={{ minHeight: 48 }}>{got.length ? TOPS.map(([n], i) => ({ n, k: got.filter((x) => x === i).length })).filter((x) => x.k).map((x) => <span key={x.n}>{x.n} <b className={x.n === 'zand' ? 'r' : 'bl'}>{x.k}×</b></span>) : <span>Nog niets gekozen.</span>}</div>
    </Frame>
  );
}

const FACTS = ['Parijs is de hoofdstad van Frankrijk', 'Berlijn is de hoofdstad van Duitsland', 'Rome is de hoofdstad van Italië', 'Madrid is de hoofdstad van Spanje', 'Wenen is de hoofdstad van Oostenrijk', 'Parijs ligt aan de Seine', 'Berlijn ligt aan de Spree', 'Rome ligt aan de Tiber', 'Madrid ligt aan de Manzanares', 'Wenen ligt aan de Donau'];

/** Een model dat alleen ware zinnen heeft gezien, en toch onzin schrijft. */
export function FluentNonsense() {
  const [n, setN] = useState(2);
  const [out, setOut] = useState<string[]>([]);
  const tally = useRef({ all: 0, ok: 0 });
  const c = useMemo(() => countNext(FACTS, n, true), [n]);
  const one = () => { const w = Array<string>(n).fill('<'); while (w[w.length - 1] !== '.' && w.length < 40) { const r = [...c.get(w.slice(-n).join(' '))!]; w.push(r[pickFrom(r.map((x) => x[1]))][0]); } return w.slice(n, -1).join(' '); };
  const write = () => { const o = Array.from({ length: 8 }, one); tally.current.all += 8; tally.current.ok += o.filter((x) => FACTS.includes(x)).length; setOut(o); };
  return (
    <Frame caption="Het model leerde van tien ware zinnen. Het kijkt alleen welk woord er kan volgen, en weet niet wat waar is.">
      <Slider id="fluent-n" label="woorden die het terugkijkt" value={n} min={1} max={5} step={1} onChange={(v) => { setN(v); setOut([]); tally.current = { all: 0, ok: 0 }; }} show={String(n)} />
      <div aria-live="polite" style={{ display: 'grid', gap: 4, margin: '10px 0', minHeight: 262, alignContent: 'start' }}>{out.map((s, i) => { const ok = FACTS.includes(s); return <div key={i} style={{ background: 'var(--paper)', borderRadius: 7, padding: '4px 9px', borderLeft: `4px solid ${ok ? 'var(--ok)' : 'var(--red)'}`, fontSize: 14 }}><b style={{ color: ok ? 'var(--ok)' : 'var(--red)' }}>{ok ? '✓' : '✗'}</b> {s}.</div>; })}{!out.length && <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>Nog niets geschreven.</span>}</div>
      <div className="readout"><span>geschreven <b>{tally.current.all}</b></span><span>waar <b className="bl">{tally.current.all ? pct(tally.current.ok / tally.current.all) : '–'}</b></span></div>
      <div className="seg"><button onClick={write}>Schrijf acht zinnen</button></div>
    </Frame>
  );
}
