import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, reduceMotion, useInterval, useWidth } from './kit';

// Figuren voor de cursus Berekenbaarheid en P vs NP.

const code: CSSProperties = { fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontFeatureSettings: "'liga' 0, 'calt' 0" };
const chip = (color: string, on = false): CSSProperties => ({ display: 'inline-block', padding: '3px 8px', borderRadius: 7, border: `2px solid ${color}`, background: on ? color : 'var(--paper)', color: on ? 'var(--paper)' : 'var(--ink)', fontWeight: 600, fontSize: 13 });
const Say = ({ children, bad = false }: { children: ReactNode; bad?: boolean }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: `4px solid ${bad ? 'var(--red)' : 'var(--blue)'}`, margin: '10px 0', fontSize: 14.5 }}>{children}</div>;
const press = (f: () => void) => ({ role: 'button', tabIndex: 0, onClick: f, onKeyDown: (e: { key: string; preventDefault: () => void }) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }, style: { cursor: 'pointer' } as CSSProperties });

// ---------- turingmachine ----------

type Rule = [state: string, see: string, write: string, move: -1 | 0 | 1, next: string];
interface Machine { name: string; tapes: string[]; start: string; blank: string; rules: Rule[] }
const beaver = (name: string, table: string): Machine => ({
  name, tapes: ['0'], start: 'A', blank: '0',
  rules: table.split(' ').flatMap((pair, i) => pair.split('/').map((r, see): Rule => ['ABCDE'[i], String(see), r[0], r[1] === 'R' ? 1 : -1, r[2] === 'H' ? 'klaar' : r[2]])),
});
const pal: Rule[] = [['start', '_', '_', 0, 'ja'], ...['a', 'b'].flatMap((x): Rule[] => [
  ['start', x, '_', 1, `heb ${x}`], [`heb ${x}`, 'a', 'a', 1, `heb ${x}`], [`heb ${x}`, 'b', 'b', 1, `heb ${x}`], [`heb ${x}`, '_', '_', -1, `zoek ${x}`],
  [`zoek ${x}`, x, '_', -1, 'terug'], [`zoek ${x}`, '_', '_', 0, 'ja'], ['terug', x, x, -1, 'terug'],
]), ['terug', '_', '_', 1, 'start']];
const MACHINES: Record<string, Machine> = {
  plus1: { name: 'plus één', tapes: ['1011', '111', '101001'], start: 'zoek', blank: '_', rules: [['zoek', '0', '0', 1, 'zoek'], ['zoek', '1', '1', 1, 'zoek'], ['zoek', '_', '_', -1, 'tel'], ['tel', '1', '0', -1, 'tel'], ['tel', '0', '1', 0, 'klaar'], ['tel', '_', '1', 0, 'klaar']] },
  palindroom: { name: 'spiegelwoord', tapes: ['abba', 'abab', 'abbaabba'], start: 'start', blank: '_', rules: pal },
  bever2: beaver('2 toestanden', '1RB/1LB 1LA/1RH'), bever3: beaver('3 toestanden', '1RB/1RH 1LB/0RC 1LC/1LA'), bever4: beaver('4 toestanden', '1RB/1LB 1LA/0LC 1RH/1LD 1RD/0RA'),
};
interface Conf { t: Record<number, string>; p: number; s: string; n: number }
const END = ['klaar', 'ja', 'nee'];
const load = (tape: string, m: Machine): Conf => ({ t: Object.fromEntries([...tape].map((c, i) => [i, c])), p: 0, s: m.start, n: 0 });
const look = (m: Machine, c: Conf) => m.rules.find((r) => r[0] === c.s && r[1] === (c.t[c.p] ?? m.blank));
const step = (m: Machine, c: Conf): Conf => { if (END.includes(c.s)) return c; const r = look(m, c); return r ? { t: { ...c.t, [c.p]: r[2] }, p: c.p + r[3], s: r[4], n: c.n + 1 } : { ...c, s: 'nee' }; };

/** Een strip papier, een kop en een lijstje regels. */
export function TuringMachine({ m0 = 'plus1', ms }: { m0?: string; ms?: string[] }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [id, setId] = useState(m0);
  const m = MACHINES[id];
  const [tape, setTape] = useState(m.tapes[0]);
  const [c, setC] = useState(() => load(m.tapes[0], m));
  const [go, setGo] = useState(false);
  const end = END.includes(c.s), rule = end ? undefined : look(m, c);
  useInterval(() => { const n = step(m, c); setC(n); if (END.includes(n.s)) setGo(false); }, go && !end ? (id === 'bever4' ? 70 : 260) : null);
  const reset = (k: string, t: string) => { setId(k); setTape(t); setC(load(t, MACHINES[k])); setGo(false); };
  const run = () => { if (!reduceMotion()) return setGo(!go); let n = c; for (let i = 0; i < 500 && !END.includes(n.s); i++) n = step(m, n); setC(n); };
  const W = Math.min(w, 480), cells = Math.max(7, 2 * Math.floor((W / 34 - 1) / 2) + 1), cw = W / cells, half = (cells - 1) / 2;
  const ones = Object.values(c.t).filter((x) => x === '1').length, isB = id.startsWith('bever'), names = ms ?? [m0];
  const arrow = (d: number) => (d === 1 ? '→' : d === -1 ? '←' : '•');
  return (
    <Frame caption="De strip loopt naar beide kanten eindeloos door. De machine ziet alleen het vakje onder de pijl. De gemarkeerde regel is nu aan de beurt.">
      {names.length > 1 && <Seg options={names.map((v) => ({ v, label: MACHINES[v].name }))} value={id} onChange={(v) => reset(v, MACHINES[v].tapes[0])} />}
      {m.tapes.length > 1 && <Seg options={m.tapes.map((v) => ({ v, label: <span style={code}>{v}</span> }))} value={tape} onChange={(v) => reset(id, v)} />}
      <div ref={ref}>
        <svg className="fig" width={W} height={86} role="img" aria-label={`Toestand ${c.s}, onder de kop staat ${c.t[c.p] ?? m.blank}`} style={{ width: W }}>
          {Array.from({ length: cells }, (_, i) => { const q = c.p - half + i, v = c.t[q] ?? m.blank, on = i === half; return <g key={i}><rect x={i * cw + 1} y={38} width={cw - 2} height={36} rx={4} fill="var(--paper)" stroke={on ? 'var(--red)' : 'var(--line)'} strokeWidth={on ? 3 : 1.5} />{v !== '_' && <text x={(i + 0.5) * cw} y={62} textAnchor="middle" fontSize={17} fontWeight={700} opacity={isB && v === '0' ? 0.35 : 1} style={{ fontFamily: 'var(--mono)' }}>{v}</text>}</g>; })}
          <path d={`M${W / 2 - 8} 26h16l-8 10z`} fill="var(--red)" /><text x={W / 2} y={19} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: 'var(--red)' }}>{c.s}</text>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>stappen <b className="r">{c.n}</b></span>{isB && <span>enen op de strip <b className="bl">{ones}</b></span>}{end && <span>{c.s === 'klaar' ? 'gestopt' : <>antwoord: <b className="bl">{c.s}</b></>}</span>}</div>
      <div style={{ ...code, fontSize: 12.5, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1px 10px', margin: '8px 0', background: 'var(--paper)', borderRadius: 10, padding: 8 }}>
        {m.rules.map((r, i) => <div key={i} style={{ padding: '2px 6px', borderRadius: 5, background: r === rule ? 'var(--blue-fill)' : 'none', fontWeight: r === rule ? 700 : 400 }}>{r[0]}, zie <b>{r[1]}</b>: schrijf <b>{r[2]}</b> {arrow(r[3])} {r[4]}</div>)}
      </div>
      <div className="seg"><button disabled={end || go} onClick={() => setC(step(m, c))}>Een stap</button><button disabled={end} onClick={run}>{go ? 'Pauze' : 'Laat lopen'}</button><button onClick={() => reset(id, tape)}>Opnieuw</button></div>
    </Frame>
  );
}

/** Programma's tegen programmateksten: stopt het? */
export function HaltTable() {
  const N = 'ABCDEF';
  const [g, setG] = useState(() => ['s∞ss∞s', '∞∞s∞ss', 'ssssss', '∞s∞∞∞s', 's∞∞sss', '∞∞∞∞∞∞'].map((r) => [...r].map((c) => c === 's')));
  const [say, setSay] = useState<ReactNode>('Tik op een vakje om het te veranderen. Wat doet de onderste rij?');
  const cross = g.map((r, i) => !r[i]);
  const cell = (v: boolean, diag: boolean, strong = false): CSSProperties => ({ ...code, width: '100%', minHeight: 36, padding: 0, borderRadius: 6, border: diag ? '2.5px solid var(--red)' : '1.5px solid var(--line)', background: v ? 'var(--blue-fill)' : 'var(--paper)', color: 'var(--ink)', fontSize: 15, fontWeight: strong || diag ? 700 : 400 });
  return (
    <Frame caption={<>s = stopt, ∞ = blijft eindeloos lopen. Elke rij is een programma, elke kolom de tekst van een programma als invoer. In het echt gaat de tabel eindeloos door.</>}>
      <div style={{ display: 'grid', gridTemplateColumns: '52px repeat(6, 1fr)', gap: 4, alignItems: 'center', fontSize: 13.5 }}>
        <span />{[...N].map((n) => <b key={n} style={{ textAlign: 'center' }}>"{n}"</b>)}
        {g.map((r, i) => [<b key={N[i]}>{N[i]}</b>, ...r.map((v, j) => <button key={`${i}-${j}`} aria-label={`Programma ${N[i]} op invoer ${N[j]}: ${v ? 'stopt' : 'loopt eindeloos'}`} onClick={() => { setG(g.map((q, a) => q.map((x, b) => (a === i && b === j ? !x : x)))); setSay(i === j ? <>Op de diagonaal! <b>dwars</b> draait meteen mee om.</> : 'Dit vakje staat niet op de diagonaal. Voor dwars maakt het niets uit.'); }} style={{ ...cell(v, i === j), cursor: 'pointer' }}>{v ? 's' : '∞'}</button>)])}
        <b style={{ color: 'var(--red)' }}>dwars</b>{cross.map((v, j) => <div key={j} style={{ ...cell(v, false, true), display: 'grid', placeItems: 'center', borderColor: 'var(--red)', borderStyle: 'dashed' }}>{v ? 's' : '∞'}</div>)}
      </div>
      <Say bad>{say}</Say>
      <div style={{ fontSize: 14, marginBottom: 6 }}>Probeer dwars in de tabel te krijgen. Schrijf hem over in rij</div>
      <div className="seg">{[...N].map((n, i) => <button key={n} onClick={() => { setG(g.map((q, a) => (a === i ? [...cross] : q))); setSay(<>Rij <b>{n}</b> is nu wat dwars net was. Maar op plek {n} is dwars daardoor <b>omgeklapt</b>. Weer niet gelijk!</>); }}>{n}</button>)}</div>
    </Frame>
  );
}

/** Welke getallen zijn samen precies het doel? */
export function SubsetSum({ d0 = 62 }: { d0?: 62 | 63 }) {
  const xs = [14, 23, 8, 31, 17, 42];
  const [goal, setGoal] = useState<number>(d0);
  const [mask, setMask] = useState(0);
  const [auto, setAuto] = useState<number | null>(null);
  const [res, setRes] = useState<ReactNode>(null);
  const sum = xs.reduce((a, v, i) => a + ((mask >> i) & 1 ? v : 0), 0), pick = xs.filter((_, i) => (mask >> i) & 1);
  const total = (k: number) => xs.reduce((a, v, i) => a + ((k >> i) & 1 ? v : 0), 0);
  const advance = () => { if (auto === null) return; if (auto > 63) { setAuto(null); setRes(<>Alle <b>64</b> mogelijkheden geprobeerd. Geen enkele is goed, dus het antwoord is <b>nee</b>.</>); return; } setMask(auto); if (total(auto) === goal) { setAuto(null); setRes(<>Gevonden, na <b>{auto + 1}</b> van de 64 mogelijkheden.</>); } else setAuto(auto + 1); };
  useInterval(advance, auto === null ? null : reduceMotion() ? 1 : 55);
  const reset = (g: number) => { setGoal(g); setMask(0); setAuto(null); setRes(null); };
  return (
    <Frame caption="Tik getallen aan. Zoeken kan lang duren. Maar heb je een antwoord, dan is nakijken zo gebeurd: gewoon optellen.">
      <Seg options={[62, 63].map((v) => ({ v, label: `doel ${v}` }))} value={goal} onChange={reset} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, margin: '12px 0' }}>{xs.map((v, i) => { const on = !!((mask >> i) & 1); return <button key={v} aria-pressed={on} onClick={() => { setMask(mask ^ (1 << i)); setAuto(null); setRes(null); }} style={{ ...code, minHeight: 52, borderRadius: 10, border: `2.5px solid ${on ? 'var(--blue)' : 'var(--line)'}`, background: on ? 'var(--blue-fill)' : 'var(--paper)', color: 'var(--ink)', fontSize: 17, fontWeight: 700, padding: 0, cursor: 'pointer' }}>{v}</button>; })}</div>
      <div className="readout" aria-live="off"><span style={code}>{pick.length ? `${pick.join(' + ')} = ` : 'nog niets gekozen: '}<b className={sum === goal ? 'bl' : 'r'}>{sum}</b></span><span>{sum === goal ? <b className="bl">precies goed</b> : sum < goal ? `nog ${goal - sum} te weinig` : `${sum - goal} te veel`}</span></div>
      <Say>{res ?? (auto === null ? 'Zoek zelf, of laat de computer alles proberen.' : `Mogelijkheid ${auto} van 64…`)}</Say>
      <div className="seg"><button disabled={auto !== null} onClick={() => { setRes(null); setAuto(0); }}>Probeer alles</button><button onClick={() => reset(goal)}>Opnieuw</button></div>
    </Frame>
  );
}

const GUESTS = ['Anna', 'Bram', 'Cem', 'Dina'];
const PARTY: Record<string, number[][]> = { lukt: [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]], nooit: [[1, 2], [-1, 3], [-2, 3], [-3, 4], [-3, -4]] };

/** Wie komt er op het feest? SAT met vier gasten. */
export function PartySat({ p0 = 'lukt' }: { p0?: 'lukt' | 'nooit' }) {
  const [v, setV] = useState([true, true, true, true]);
  const [seen, setSeen] = useState(() => new Set(['1111']));
  const cl = PARTY[p0], lit = (l: number) => (l > 0) === v[Math.abs(l) - 1], good = cl.filter((c) => c.some(lit)).length;
  const flip = (i: number) => { const n = v.map((x, j) => (j === i ? !x : x)); setV(n); setSeen(new Set(seen).add(n.map(Number).join(''))); };
  return (
    <Frame caption="Een zin klopt als minstens één van de stukjes klopt. Alle zinnen moeten tegelijk kloppen.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 10 }}>{GUESTS.map((g, i) => <button key={g} aria-pressed={v[i]} onClick={() => flip(i)} style={{ minHeight: 56, borderRadius: 10, border: `2.5px solid ${v[i] ? 'var(--blue)' : 'var(--line)'}`, background: v[i] ? 'var(--blue-fill)' : 'var(--paper)', color: 'var(--ink)', font: 'inherit', fontWeight: 700, fontSize: 14.5, cursor: 'pointer', padding: 2 }}>{g}<div style={{ fontSize: 12, fontWeight: 500 }}>{v[i] ? 'komt' : 'komt niet'}</div></button>)}</div>
      <div style={{ display: 'grid', gap: 5 }}>{cl.map((c, i) => { const ok = c.some(lit); return <div key={i} style={{ borderRadius: 8, padding: '6px 10px', background: 'var(--paper)', borderLeft: `5px solid ${ok ? 'var(--ok)' : 'var(--red)'}`, fontSize: 14 }}><b aria-hidden="true" style={{ color: ok ? 'var(--ok)' : 'var(--red)', marginRight: 6 }}>{ok ? '✓' : '✗'}</b>{c.map((l, j) => <span key={j}>{j > 0 && ' of '}<span style={{ fontWeight: lit(l) ? 700 : 400, opacity: lit(l) ? 1 : 0.6 }}>{GUESTS[Math.abs(l) - 1]} {l > 0 ? 'wel' : 'niet'}</span></span>)}</div>; })}</div>
      <div className="readout" aria-live="polite"><span>zinnen goed <b className={good === cl.length ? 'bl' : 'r'}>{good} van {cl.length}</b></span><span>geprobeerd <b>{seen.size} van 16</b></span></div>
      {(good === cl.length || seen.size === 16) && <Say>{good === cl.length ? <><b>Dit is een goed feest.</b> Alle zinnen kloppen.</> : 'Alle 16 mogelijkheden gehad.'}</Say>}
    </Frame>
  );
}

const TINT = ['var(--red)', 'var(--blue)', 'var(--warn)'], TNAME = ['rood', 'blauw', 'oranje'];

/** Een kaart kleuren is hetzelfde als een rij zinnen waar maken. */
export function ColorToSat() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState([-1, -1, -1, -1]);
  const W = Math.min(w, 420), H = 190, P = [[0.18, 95], [0.5, 34], [0.5, 156], [0.82, 95]].map(([x, y]) => [x * W, y]), E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]];
  const bad = E.flatMap(([a, b]) => [0, 1, 2].filter((c) => k[a] === c && k[b] === c)).length, good = 19 - k.filter((c) => c < 0).length - bad;
  const mark = (ok: boolean, t: string) => <span style={{ ...chip(ok ? 'var(--ok)' : 'var(--red)', !ok), fontSize: 12, padding: '1px 6px' }}>{ok ? '✓' : '✗'} {t}</span>;
  return (
    <Frame caption="Tik op een punt voor een volgende kleur. Onderaan staat dezelfde puzzel als negentien zinnen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="group" aria-label="Vier punten met vijf lijnen" style={{ width: W }}>
          {E.map(([a, b], i) => { const x = k[a] >= 0 && k[a] === k[b]; return <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={x ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={x ? 5 : 2.5} strokeDasharray={x ? '7 5' : undefined} />; })}
          {P.map(([x, y], i) => <g key={i} {...press(() => setK(k.map((c, j) => (j === i ? (c === 2 ? -1 : c + 1) : c))))} aria-label={`Punt ${'ABCD'[i]}: ${k[i] < 0 ? 'geen kleur' : TNAME[k[i]]}`}><circle cx={x} cy={y} r={26} fill={k[i] < 0 ? 'var(--paper)' : TINT[k[i]]} stroke={k[i] < 0 ? 'var(--ink)' : TINT[k[i]]} strokeWidth={2.5} /><text x={x} y={y + 1} textAnchor="middle" fontSize={16} fontWeight={700} style={{ fill: k[i] < 0 ? 'var(--ink)' : 'var(--paper)' }}>{'ABCD'[i]}</text><text x={x} y={y + 14} textAnchor="middle" fontSize={10} style={{ fill: k[i] < 0 ? 'var(--ink)' : 'var(--paper)' }}>{k[i] < 0 ? 'geen' : TNAME[k[i]]}</text></g>)}
        </svg>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, margin: '6px 0 4px' }}>elk punt is rood, of blauw, of oranje</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>{k.map((c, i) => <span key={i}>{mark(c >= 0, 'ABCD'[i])}</span>)}</div>
      <div style={{ fontSize: 13, fontWeight: 700, margin: '8px 0 4px' }}>buren zijn niet allebei…</div>
      {E.map(([a, b], i) => <div key={i} style={{ display: 'flex', gap: 5, alignItems: 'center', marginBottom: 4 }}><b style={{ ...code, fontSize: 13, width: 34 }}>{'ABCD'[a]}–{'ABCD'[b]}</b>{TNAME.map((n, c) => <span key={n}>{mark(!(k[a] === c && k[b] === c), n)}</span>)}</div>)}
      <div className="readout" aria-live="polite"><span>zinnen waar <b className={good === 19 ? 'bl' : 'r'}>{good} van 19</b></span>{good === 19 && <span>en de kleuring klopt</span>}</div>
    </Frame>
  );
}

// ---------- slim zoeken ----------

const HARD: Record<string, number[][]> = {
  lukt: [[-1, -2, 5], [-1, 3, -5], [-1, 4], [1, 4], [-1, -4], [1, -5, 6], [-2, -3, -4], [-2, 3, -4], [-4, 5], [4, -6], [5, 6]],
  nooit: [[1, -2, -5], [1, -3, -6], [1, 4], [-1, -5], [-2, 3], [-2, 3, -6], [2, 5], [2, -5], [-2, 6], [-3, 4], [-3, -4, -5], [5, -6]],
};
type Know = Record<number, boolean>;
interface Trace { kind: 'kies' | 'terug' | 'moet' | 'botst' | 'klaar' | 'op'; l: number; c: number; know: Know; depth: number }
const state = (c: number[], k: Know): 'waar' | number[] => (c.some((l) => k[Math.abs(l)] === l > 0) ? 'waar' : c.filter((l) => k[Math.abs(l)] === undefined));
function search(cl: number[][]): Trace[] {
  const out: Trace[] = [];
  const go = (k0: Know, d: number): boolean => {
    const k = { ...k0 }; const say = (kind: Trace['kind'], l = 0, c = -1) => out.push({ kind, l, c, know: { ...k }, depth: d });
    for (;;) {
      const st = cl.map((c) => state(c, k)), dead = st.findIndex((s) => s !== 'waar' && !s.length);
      if (dead >= 0) { say('botst', 0, dead); return false; }
      const one = st.findIndex((s) => s !== 'waar' && s.length === 1); if (one < 0) break;
      const l = (st[one] as number[])[0]; k[Math.abs(l)] = l > 0; say('moet', l, one);
    }
    const open = cl.filter((c) => state(c, k) !== 'waar').flat().map(Math.abs).filter((x) => k[x] === undefined).sort((a, b) => a - b)[0];
    if (!open) { say('klaar'); return true; }
    for (const b of [true, false]) { out.push({ kind: b ? 'kies' : 'terug', l: b ? open : -open, c: -1, know: { ...k, [open]: b }, depth: d }); if (go({ ...k, [open]: b }, d + 1)) return true; }
    return false;
  };
  if (!go({}, 0)) out.push({ kind: 'op', l: 0, c: -1, know: {}, depth: 0 });
  return out;
}
const lname = (l: number) => `${l < 0 ? '¬' : ''}${'?ABCDEF'[Math.abs(l)]}`;

/** Kiezen, gevolgen trekken, en terug als het botst. */
export function SatSolver() {
  const [p, setP] = useState('lukt');
  const [n, setN] = useState(0);
  const cl = HARD[p], tr = useMemo(() => search(cl), [cl]), cur = n ? tr[n - 1] : null, know = cur?.know ?? {};
  const picks = tr.slice(0, n).filter((t) => t.kind === 'kies' || t.kind === 'terug').length;
  const word = (t: Trace) => ({ kies: <>Gok: <b>{lname(t.l)}</b>.</>, terug: <>Terug. Dan maar <b>{lname(t.l)}</b>.</>, moet: <>Zin {t.c + 1} heeft nog één kans, dus <b>{lname(t.l)}</b> moet.</>, botst: <><b style={{ color: 'var(--red)' }}>Botsing:</b> zin {t.c + 1} kan niet meer waar worden.</>, klaar: <><b style={{ color: 'var(--blue)' }}>Gelukt.</b> Alle zinnen zijn waar.</>, op: <><b>Er is geen oplossing.</b> Beide kanten van elke gok liepen vast.</> })[t.kind];
  return (
    <Frame caption="A betekent: A is waar. ¬A betekent: A is niet waar. Grijs: deze zin is al waar. Doorgestreept: dit stukje kan niet meer.">
      <Seg options={[{ v: 'lukt', label: 'puzzel 1' }, { v: 'nooit', label: 'puzzel 2' }]} value={p} onChange={(v) => { setP(v); setN(0); }} />
      <div style={{ display: 'flex', gap: 5, margin: '10px 0' }}>{[1, 2, 3, 4, 5, 6].map((x) => <span key={x} style={{ ...chip(know[x] === undefined ? 'var(--line)' : know[x] ? 'var(--blue)' : 'var(--red)'), flex: 1, textAlign: 'center', padding: '3px 0' }}>{'?ABCDEF'[x]}<div style={{ fontSize: 11, fontWeight: 500 }}>{know[x] === undefined ? '?' : know[x] ? 'waar' : 'niet'}</div></span>)}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>{cl.map((c, i) => { const s = state(c, know), hot = cur?.c === i; return <div key={i} style={{ ...code, fontSize: 13, padding: '5px 6px', borderRadius: 7, background: 'var(--paper)', border: `2px solid ${hot ? 'var(--red)' : 'var(--line)'}`, opacity: s === 'waar' && !hot ? 0.45 : 1, whiteSpace: 'nowrap' }}><span style={{ color: 'var(--ink-3)', fontSize: 10.5 }}>{i + 1} </span>{c.map((l, j) => { const x = know[Math.abs(l)]; return <span key={j} style={{ marginRight: 5, fontWeight: x === l > 0 ? 700 : 400, textDecoration: x !== undefined && x !== l > 0 ? 'line-through' : 'none' }}>{lname(l)}</span>; })}</div>; })}</div>
      <div style={{ margin: '10px 0', padding: 8, borderRadius: 10, background: 'var(--paper)', minHeight: 132, fontSize: 13.5, display: 'grid', alignContent: 'start', gap: 2 }}>{tr.slice(0, n).slice(-6).map((t, i, a) => <div key={n - a.length + i} style={{ paddingLeft: 4 + 14 * t.depth, opacity: i === a.length - 1 ? 1 : 0.6 }}>{word(t)}</div>)}{!n && <span style={{ color: 'var(--ink-3)' }}>Nog niets gedaan.</span>}</div>
      <div className="readout" aria-live="polite"><span>gokken <b className="r">{picks}</b></span><span>alles proberen: <b>64</b></span></div>
      <div className="seg"><button disabled={n >= tr.length} onClick={() => setN(n + 1)}>Volgende stap</button><button disabled={!n} onClick={() => setN(n - 1)}>Terug</button><button onClick={() => setN(0)}>Opnieuw</button></div>
    </Frame>
  );
}

const TOWNS: Record<string, { p: [number, number][]; e: [number, number][]; best: number }> = {
  rooster: { p: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]], e: [[0, 1], [2, 5], [3, 4], [6, 7], [0, 3], [1, 2], [1, 4], [3, 6], [4, 5], [4, 7], [5, 8], [7, 8]], best: 4 },
  wirwar: { p: [[0.5, 0], [0, 0.7], [1.2, 0.6], [0.5, 1.4], [1.7, 1.2], [0.9, 2], [2, 2]], e: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 6], [4, 5]], best: 4 },
};

/** Zet wachters op kruispunten tot elke straat bewaakt is. */
export function Guards() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [id, setId] = useState('rooster');
  const [on, setOn] = useState<number[]>([]);
  const [pairs, setPairs] = useState<number[]>([]);
  const T = TOWNS[id], W = Math.min(w, 400), H = 240, X = (i: number) => W / 2 + (T.p[i][0] - 1) * Math.min(110, W * 0.36), Y = (i: number) => 32 + T.p[i][1] * 88;
  const watched = (e: [number, number]) => on.includes(e[0]) || on.includes(e[1]), open = T.e.findIndex((e) => !watched(e)), left = T.e.filter((e) => !watched(e)).length;
  const reset = (v: string) => { setId(v); setOn([]); setPairs([]); };
  return (
    <Frame caption="Een wachter op een kruispunt ziet alle straten die daar beginnen. Tik op kruispunten. Hoe weinig wachters heb je nodig?">
      <Seg options={[{ v: 'rooster', label: 'rechte straten' }, { v: 'wirwar', label: 'oude stad' }]} value={id} onChange={reset} />
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="group" aria-label="Kaart met straten en kruispunten" style={{ width: W }}>
          {T.e.map((e, i) => <line key={i} x1={X(e[0])} y1={Y(e[0])} x2={X(e[1])} y2={Y(e[1])} stroke={pairs.includes(i) ? 'var(--red)' : watched(e) ? 'var(--blue)' : 'var(--ink-3)'} strokeWidth={pairs.includes(i) ? 7 : watched(e) ? 5 : 2.5} strokeDasharray={watched(e) ? undefined : '6 5'} />)}
          {T.p.map((_, i) => { const a = on.includes(i); return <g key={i} {...press(() => { setOn(a ? on.filter((x) => x !== i) : [...on, i]); setPairs([]); })} aria-label={`Kruispunt ${i + 1}${a ? ', met wachter' : ''}`} aria-pressed={a}><circle cx={X(i)} cy={Y(i)} r={24} fill="transparent" /><circle cx={X(i)} cy={Y(i)} r={15} fill={a ? 'var(--blue)' : 'var(--paper)'} stroke={a ? 'var(--blue)' : 'var(--ink)'} strokeWidth={2.5} />{a && <path d={`M${X(i) - 8} ${Y(i)}q8 -9 16 0q-8 9 -16 0z`} fill="none" stroke="var(--paper)" strokeWidth={2} />}{a && <circle cx={X(i)} cy={Y(i)} r={2.6} fill="var(--paper)" />}</g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>wachters <b className="bl">{on.length}</b></span><span>straten zonder toezicht <b className="r">{left}</b></span></div>
      <Say>{pairs.length > 0 ? <>De {pairs.length} rode straten raken elkaar niet. Elke rode straat heeft dus een <b>eigen</b> wachter nodig: minstens {pairs.length}. {left === 0 && <>Wij hebben er {on.length}, dus hoogstens <b>twee keer</b> te veel.</>}</> : left > 0 ? 'De stippellijnen zijn nog niet bewaakt.' : on.length === T.best ? <><b>Alles bewaakt, met {T.best}.</b> Minder kan niet.</> : <>Alles bewaakt. Kan het ook met minder dan {on.length}?</>}</Say>
      <div className="seg"><button disabled={open < 0} onClick={() => { const e = T.e[open]; setPairs(on.length && !pairs.length ? [open] : [...pairs, open]); setOn([...new Set([...on, ...e])]); }}>Neem een onbewaakte straat, zet er twee</button><button onClick={() => reset(id)}>Opnieuw</button></div>
    </Frame>
  );
}

const PROB: { n: string; z: 'p' | 'np' | 'npc' | 'exp' | 'on'; x: number; t: string }[] = [
  { n: 'sorteren', z: 'p', x: 0.24, t: 'Makkelijk. Ook voor een miljard getallen.' },
  { n: 'kortste weg', z: 'p', x: 0.42, t: 'Je telefoon doet het de hele dag, met het algoritme van Dijkstra.' },
  { n: 'is dit een priemgetal?', z: 'p', x: 0.6, t: 'Lang onzeker. In 2002 bewezen Agrawal, Kayal en Saxena dat het in P zit.' },
  { n: 'kleuren met 2 kleuren', z: 'p', x: 0.78, t: 'Kies één kleur, en de rest volgt vanzelf.' },
  { n: 'getal in priemen ontbinden', z: 'np', x: 0.36, t: 'Nakijken is vermenigvuldigen. Niemand weet of het in P zit, en niemand heeft bewezen dat het NP-volledig is. RSA rekent erop dat het moeilijk is.' },
  { n: 'zijn deze netwerken gelijk?', z: 'np', x: 0.64, t: 'Ook zo\'n twijfelgeval. In 2015 vond László Babai een methode die bijna snel genoeg is.' },
  { n: 'SAT', z: 'npc', x: 0.22, t: 'De eerste waarvan bewezen werd dat hij NP-volledig is.' },
  { n: 'sudoku van n bij n', z: 'npc', x: 0.41, t: 'Eentje van 9 bij 9 is klein genoeg. Maar groeit hij, dan wordt het lastig.' },
  { n: 'kleuren met 3 kleuren', z: 'npc', x: 0.6, t: 'Eén kleur meer dan twee, en alles is anders.' },
  { n: 'rondreis korter dan k?', z: 'npc', x: 0.79, t: 'De handelsreiziger, als vraag met ja of nee.' },
  { n: 'schaken op n bij n', z: 'exp', x: 0.4, t: 'Wie wint er vanuit deze stand? Bewezen: dit zit zeker níet in P.' },
  { n: 'stopt dit programma?', z: 'on', x: 0.3, t: 'Geen enkele computer kan dit altijd beantwoorden, hoe lang hij ook rekent.' },
  { n: 'past deze set tegels?', z: 'on', x: 0.7, t: 'Kun je met deze tegels een oneindige vloer leggen? In 1966 bewees Robert Berger dat geen programma dat voor elke set tegels kan zeggen.' },
];

/** Welke vraag hoort in welk gebied? */
export function ComplexityMap() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [sel, setSel] = useState(7);
  const [eq, setEq] = useState(0);
  const W = Math.min(w, 460), H = 330, Y = { on: 46, exp: 132, npc: 186, np: 224, p: 288 };
  const zones: [number, number, string, string][] = [[0, 0, 'alle ja/nee-vragen', 'var(--ink-3)'], [10, 70, 'op te lossen', 'var(--ink-2)'], [20, 104, 'EXP: in exponentiële tijd', 'var(--warn)'], [30, 148, eq ? 'P = NP: snel op te lossen én na te kijken' : 'NP: snel na te kijken', 'var(--red)']];
  const q = PROB[sel];
  return (
    <Frame caption="Elk vak zit helemaal in het vak eromheen. De bovenrand van NP bevat de zwaarste vragen: de NP-volledige.">
      <Seg options={[{ v: 0, label: 'als P niet gelijk is aan NP' }, { v: 1, label: 'als P = NP' }]} value={eq} onChange={setEq} />
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="group" aria-label="Kaart van moeilijkheid" style={{ width: W }}>
          {zones.map(([x, y, t, c], i) => <g key={i}><rect x={x + 2} y={y + 2} width={W - 2 * x - 4} height={H - y - 4 - x * 0.6} rx={14} fill={i === 3 && eq ? 'var(--blue-fill)' : 'var(--paper)'} stroke={c} strokeWidth={2.5} /><text x={x + 14} y={y + 20} fontSize={12.5} fontWeight={700}>{t}</text></g>)}
          {!eq && <g><rect x={42} y={246} width={W - 84} height={62} rx={12} fill="var(--blue-fill)" stroke="var(--blue)" strokeWidth={2.5} /><text x={54} y={265} fontSize={12.5} fontWeight={700}>P: snel op te lossen</text></g>}
          {!eq && <text x={W - 44} y={208} textAnchor="end" fontSize={11}>NP-volledig ↑</text>}
          {PROB.map((p, i) => { const s = i === sel, x = p.x * W, y = Y[p.z]; return <g key={p.n} {...press(() => setSel(i))} aria-label={p.n} aria-pressed={s}><circle cx={x} cy={y} r={20} fill="transparent" /><circle cx={x} cy={y} r={s ? 10 : 6.5} fill={s ? 'var(--red)' : 'var(--ink)'} stroke="var(--paper)" strokeWidth={2} /></g>; })}
        </svg>
      </div>
      <Say><b>{q.n}</b><br />{q.t}{eq === 1 && (q.z === 'npc' || q.z === 'np') && <> <b>Als P = NP, dan bestaat hier een snelle methode voor.</b></>}</Say>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{PROB.map((p, i) => <button key={p.n} aria-pressed={i === sel} onClick={() => setSel(i)} style={{ font: 'inherit', fontSize: 13, minHeight: 36, padding: '4px 10px', borderRadius: 18, border: `1.5px solid ${i === sel ? 'var(--red)' : 'var(--line)'}`, background: 'var(--paper)', color: 'var(--ink)', fontWeight: i === sel ? 700 : 400, cursor: 'pointer' }}>{p.n}</button>)}</div>
    </Frame>
  );
}
