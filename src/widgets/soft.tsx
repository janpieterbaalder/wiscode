import { useState } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Goed programmeren.

/** Coderegels met een kleur per regel. */
function Code({ lines, mark }: { lines: string[]; mark?: (i: number) => { bg?: string; bar?: string; note?: string } | undefined }) {
  return (
    <div style={{ fontFamily: 'var(--mono)', fontVariantLigatures: 'none', fontFeatureSettings: "'liga' 0, 'calt' 0", fontSize: 12.5, lineHeight: 1.75, overflowX: 'auto', borderRadius: 10, border: '1px solid var(--line)', background: 'var(--paper)', padding: '6px 0' }}>
      <div style={{ minWidth: 'max-content' }}>
        {lines.map((l, i) => { const m = mark?.(i); return <div key={i} style={{ whiteSpace: 'pre', padding: '0 10px 0 6px', borderLeft: `4px solid ${m?.bar ?? 'transparent'}`, background: m?.bg, color: 'var(--ink)' }}>{l || ' '}{m?.note && <b style={{ color: 'var(--red)' }}>{`   ${m.note}`}</b>}</div>; })}
      </div>
    </div>
  );
}

// ---------- een val voor fouten ----------

const show = (r: number[]) => `[${r.join(', ')}]`.replaceAll('-', '−');
const INPUTS: number[][] = [[3, 7, 5], [9, 2, 4], [1, 2, 8], [-5, -2], [4], []];
type Out = number | null | 'crash';
const best = (r: number[], s: number) => r.reduce((m, x) => (x > m ? x : m), s);
const VERSIONS: { bug: string; f: (r: number[]) => Out }[] = [
  { bug: 'begint te vergelijken bij 0', f: (r) => (r.length ? best(r, 0) : null) },
  { bug: 'slaat het laatste getal over', f: (r) => (r.length ? best(r.slice(0, -1), r[0]) : null) },
  { bug: 'slaat het eerste getal over', f: (r) => (!r.length ? null : r.length === 1 ? 'crash' : best(r.slice(1), r[1])) },
  { bug: 'heeft geen plan voor een lege lijst', f: (r) => (r.length ? best(r, r[0]) : 'crash') },
];
const right = (r: number[]): Out => (r.length ? Math.max(...r) : null);

/** Kies tests en kijk welke kapotte versies erdoor de mand vallen. */
export function TestBench() {
  const [on, setOn] = useState<boolean[]>(INPUTS.map(() => false));
  const used = INPUTS.filter((_, i) => on[i]);
  const caught = VERSIONS.map((v) => used.find((r) => v.f(r) !== right(r)));
  const n = caught.filter(Boolean).length;
  return (
    <Frame caption="Vier versies van een functie die het grootste getal uit een lijst moet geven. Ze zijn alle vier kapot. Bij een lege lijst hoort er niets uit te komen (None).">
      <div className="seg" style={{ marginBottom: 10 }}>{INPUTS.map((r, i) => <button key={i} aria-pressed={on[i]} onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))} style={{ fontFamily: 'var(--mono)' }}>{show(r)}</button>)}</div>
      <div style={{ display: 'grid', gap: 6 }}>
        {VERSIONS.map((v, i) => { const c = caught[i], o = c && v.f(c); return (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, padding: '6px 10px', borderRadius: 10, border: `2px solid ${c ? 'var(--red)' : 'var(--line)'}`, background: c ? 'color-mix(in srgb, var(--red) 12%, var(--paper))' : 'var(--paper)' }}>
            <b style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>Versie {i + 1}</b>
            <span style={{ fontSize: 14 }}>{c ? <>gepakt! Bij <b>{show(c)}</b> {o === 'crash' ? 'loopt hij vast' : <>geeft hij <b>{String(o).replace('-', '−')}</b></>}. Hij {v.bug}.</> : used.length ? 'komt overal goed doorheen' : 'nog niet getest'}</span>
          </div>); })}
      </div>
      <div className="readout" aria-live="polite"><span>tests <b>{used.length}</b></span><span>fouten gevonden <b className={n === 4 ? 'bl' : 'r'}>{n} van 4</b></span></div>
    </Frame>
  );
}

// ---------- welke regels worden geraakt? ----------

const LEAP = ['def schrikkeljaar(j):', '    if j % 400 == 0:', '        return True', '    if j % 100 == 0:', '        return False', '    if j % 4 == 0:', '        return True', '    return False'];
const YEARS = [2024, 2023, 1900, 2000];
const hits = (j: number) => (j % 400 === 0 ? [1, 2] : j % 100 === 0 ? [1, 3, 4] : j % 4 === 0 ? [1, 3, 5, 6] : [1, 3, 5, 7]);

/** Welke regels van de functie zijn door een test geraakt? */
export function Coverage() {
  const [on, setOn] = useState<number[]>([2024]);
  const hit = new Set(on.flatMap(hits));
  return (
    <Frame caption="Blauw: deze regel is door minstens één test uitgevoerd. Rood: geen enkele test is hier ooit geweest.">
      <Code lines={LEAP} mark={(i) => (i === 0 ? undefined : hit.has(i) ? { bar: 'var(--blue)', bg: 'color-mix(in srgb, var(--blue) 14%, transparent)' } : { bar: 'var(--red)', bg: 'color-mix(in srgb, var(--red) 12%, transparent)' })} />
      <div className="readout" aria-live="polite"><span>geraakt <b className={hit.size === 7 ? 'bl' : 'r'}>{hit.size} van 7</b> regels</span><span>{on.length ? on.map((j) => `${j}: ${j % 400 === 0 || (j % 4 === 0 && j % 100 !== 0) ? 'ja' : 'nee'}`).join(', ') : 'geen tests'}</span></div>
      <div className="seg">{YEARS.map((j) => <button key={j} aria-pressed={on.includes(j)} onClick={() => setOn((o) => (o.includes(j) ? o.filter((v) => v !== j) : [...o, j]))}>{j}</button>)}</div>
    </Frame>
  );
}

// ---------- stap voor stap ----------

type Snap = { line: number; vars: [string, string][]; out?: string };
const list = (r: number[]) => `[${r.join(', ')}]`;
function sumTrace(name: string, r: number[], from: number, last: (s: number) => string): Snap[] {
  const t: Snap[] = [{ line: 0, vars: [] }, { line: 1, vars: [[name, list(r)]] }]; let s = 0;
  const base = (i?: number): [string, string][] => [[name, list(r)], ['som', String(s)], ...(i === undefined ? [] : ([['i', String(i)]] as [string, string][]))];
  for (let i = from; i < r.length; i++) { t.push({ line: 2, vars: base(i > from ? i - 1 : undefined) }, { line: 3, vars: base(i) }); s += r[i]; }
  t.push({ line: 2, vars: base(r.length - 1) }, { line: 4, vars: base(r.length - 1) }, { line: -1, vars: base(r.length - 1), out: last(s) });
  return t;
}
const PROGS = {
  som: { label: 'Optellen', want: '12', code: ['rij = [4, 7, 1]', 'som = 0', 'for i in range(len(rij)):', '    som = som + rij[i]', 'print(som)'], t: sumTrace('rij', [4, 7, 1], 0, String) },
  fout: { label: 'Gemiddelde', want: '7.0', code: ['punten = [6, 8, 7]', 'som = 0', 'for i in range(1, len(punten)):', '    som = som + punten[i]', 'print(som / len(punten))'], t: sumTrace('punten', [6, 8, 7], 1, (s) => (s / 3).toFixed(1)) },
  alias: { label: 'Twee namen', want: '[1, 2, 3]', code: ['a = [1, 2, 3]', 'b = a', 'b.append(4)', 'print(a)'], t: [{ line: 0, vars: [] }, { line: 1, vars: [['a', '[1, 2, 3]']] }, { line: 2, vars: [['a', '[1, 2, 3]'], ['b', 'dezelfde lijst als a']] }, { line: 3, vars: [['a', '[1, 2, 3, 4]'], ['b', 'dezelfde lijst als a']] }, { line: -1, vars: [['a', '[1, 2, 3, 4]'], ['b', 'dezelfde lijst als a']], out: '[1, 2, 3, 4]' }] as Snap[] },
};
type ProgKey = keyof typeof PROGS;

/** Loop regel voor regel door een programma en kijk naar de variabelen. */
export function Stepper({ p0 = 'som' }: { p0?: ProgKey }) {
  const [key, setKey] = useState<ProgKey>(p0);
  const [k, setK] = useState(0);
  const P = PROGS[key], s = P.t[k], prev = P.t[Math.max(0, k - 1)].vars;
  return (
    <Frame caption="De balk wijst de regel aan die nu aan de beurt is. Rood is wat er net veranderd is.">
      <Code lines={P.code} mark={(i) => (i === s.line ? { bar: 'var(--red)', bg: 'color-mix(in srgb, var(--red) 14%, transparent)' } : undefined)} />
      <div style={{ display: 'grid', gap: 4, margin: '10px 0', minHeight: 96, alignContent: 'start' }}>
        {s.vars.length === 0 && <span style={{ color: 'var(--ink-2)', fontSize: 14 }}>Nog geen variabelen.</span>}
        {s.vars.map(([n, v]) => { const old = prev.find((p) => p[0] === n)?.[1]; return <div key={n} style={{ display: 'flex', gap: 10, fontFamily: 'var(--mono)', fontSize: 14 }}><b style={{ minWidth: 58 }}>{n}</b><span style={{ color: old === v ? 'var(--ink)' : 'var(--red)', fontWeight: old === v ? 400 : 700 }}>{v}</span></div>; })}
      </div>
      <div className="readout" aria-live="polite"><span>stap <b>{k}</b> van {P.t.length - 1}</span><span>verwacht <b className="bl">{P.want}</b></span>{s.out && <span>uitvoer <b className={s.out === P.want ? 'bl' : 'r'}>{s.out}</b></span>}</div>
      <div className="seg"><button disabled={k === 0} onClick={() => setK((v) => v - 1)}>Terug</button><button disabled={k === P.t.length - 1} onClick={() => setK((v) => v + 1)}>Volgende stap</button><button onClick={() => setK(0)}>Opnieuw</button></div>
      <Seg options={(Object.keys(PROGS) as ProgKey[]).map((v) => ({ v, label: PROGS[v].label }))} value={key} onChange={(v) => { setKey(v); setK(0); }} />
    </Frame>
  );
}

// ---------- halverend zoeken naar de fout ----------

/** Zestien stappen achter elkaar, en ergens gaat het mis. */
export function BugHunt() {
  const [bug, setBug] = useState(11);
  const [seen, setSeen] = useState<number[]>([]);
  const good = Math.max(0, ...seen.filter((i) => i < bug)), bad = Math.min(16, ...seen.filter((i) => i >= bug)), done = bad - good === 1;
  const fresh = () => { let b = bug; while (b === bug) b = 2 + Math.floor(Math.random() * 14); setBug(b); setSeen([]); };
  return (
    <Frame caption="Een programma van zestien stappen. Aan het begin klopt alles, na stap 16 is de uitkomst fout. Tik op een stap om de tussenstand daar te bekijken.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
        {Array.from({ length: 16 }, (_, k) => k + 1).map((i) => {
          const isBad = i >= bad, isGood = i <= good, look = seen.includes(i) || i === 16, c = isBad ? 'var(--red)' : isGood ? 'var(--blue)' : 'var(--ink-3)';
          return <button key={i} disabled={isBad || isGood} onClick={() => setSeen((s) => [...s, i])} aria-label={`Stap ${i}${isBad ? ', fout' : isGood ? ', goed' : ''}`} style={{ minHeight: 46, borderRadius: 10, border: `2px ${look || !(isBad || isGood) ? 'solid' : 'dashed'} ${c}`, background: isBad || isGood ? `color-mix(in srgb, ${c} ${look ? 26 : 8}%, var(--paper))` : 'var(--paper)', color: 'var(--ink)', fontWeight: 700, fontSize: 15, cursor: isBad || isGood ? 'default' : 'pointer' }}>{i}{isBad ? ' ✗' : isGood ? ' ✓' : ''}</button>;
        })}
      </div>
      <div className="readout" aria-live="polite"><span>gekeken <b>{seen.length}</b> keer</span><span>{done ? <>de fout zit in stap <b className="r">{bad}</b></> : <>nog <b>{bad - good}</b> verdachte stappen</>}</span></div>
      <div className="seg"><button onClick={fresh}>Nieuwe fout</button></div>
    </Frame>
  );
}

// ---------- opknappen met een vangnet ----------

const STAGES: { t: string; c: (op: string) => string[] }[] = [
  { t: 'zo kreeg je hem', c: (o) => ['def f(l):', '    t = 0', '    for x in l:', `        if x[1] ${o} 10:`, '            t = t + x[0]*x[1]*0.9', '        else:', '            t = t + x[0]*x[1]', '    return t'] },
  { t: 'duidelijke namen', c: (o) => ['def totaal(bon):', '    som = 0', '    for prijs, aantal in bon:', `        if aantal ${o} 10:`, '            som = som + prijs*aantal*0.9', '        else:', '            som = som + prijs*aantal', '    return som'] },
  { t: 'getallen met een naam', c: (o) => ['GRENS = 10', 'KORTING = 0.1', '', 'def totaal(bon):', '    som = 0', '    for prijs, aantal in bon:', '        bedrag = prijs * aantal', `        if aantal ${o} GRENS:`, '            bedrag *= 1 - KORTING', '        som += bedrag', '    return som'] },
  { t: 'één klus per functie', c: (o) => ['GRENS = 10', 'KORTING = 0.1', '', 'def regel(prijs, aantal):', '    bedrag = prijs * aantal', `    if aantal ${o} GRENS:`, '        bedrag *= 1 - KORTING', '    return bedrag', '', 'def totaal(bon):', '    return sum(regel(p, a)', '               for p, a in bon)'] },
];

/** Vier versies van dezelfde functie, met tests die groen moeten blijven. */
export function Refactor({ s0 = 0 }: { s0?: number }) {
  const [k, setK] = useState(s0);
  const [slip, setSlip] = useState(false);
  const f = (b: [number, number][]) => b.reduce((s, [p, a]) => s + p * a * ((slip ? a >= 10 : a > 10) ? 0.9 : 1), 0);
  const tests: { t: string; b: [number, number][]; want: number }[] = [{ t: '3 stuks van 2 euro', b: [[2, 3]], want: 6 }, { t: 'precies 10 stuks', b: [[1, 10]], want: 10 }, { t: '20 stuks, met korting', b: [[1, 20]], want: 18 }, { t: 'lege bon', b: [], want: 0 }];
  return (
    <Frame caption="Bij meer dan tien stuks krijg je 10% korting. De code verandert bij elke stap van vorm. De tests eronder controleren of hij nog hetzelfde doet.">
      <div style={{ minHeight: 278 }}><Code lines={STAGES[k].c(slip ? '>=' : '>')} mark={(i) => (slip && STAGES[k].c('>=')[i].includes('>=') ? { bar: 'var(--red)', bg: 'color-mix(in srgb, var(--red) 14%, transparent)' } : undefined)} /></div>
      <div style={{ display: 'grid', gap: 4, margin: '10px 0' }}>{tests.map((t) => { const v = Math.round(f(t.b) * 100) / 100, ok = v === t.want; return <div key={t.t} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 14, padding: '4px 10px', borderRadius: 8, borderLeft: `5px solid ${ok ? 'var(--ok)' : 'var(--red)'}`, background: 'var(--paper)' }}><span>{t.t}</span><b style={{ color: ok ? 'var(--ink)' : 'var(--red)' }}>{ok ? `✓ ${v}` : `✗ ${v}, verwacht ${t.want}`}</b></div>; })}</div>
      <div className="controls"><Slider id="ref-k" label="versie" value={k} min={0} max={3} step={1} onChange={setK} show={STAGES[k].t} /></div>
      <div className="seg"><button aria-pressed={slip} onClick={() => setSlip((v) => !v)}>Maak per ongeluk een foutje</button></div>
    </Frame>
  );
}

// ---------- takken ----------

type Lines = [string, string];
type Repo = { nodes: { lane: 0 | 1; from: number[]; label: string }[]; base: Lines; main: Lines; side: Lines | null; tip: [number, number]; clash: number | null; n: number };
const START: Repo = { nodes: [{ lane: 0, from: [], label: 'begin' }], base: ['Hallo', 'Tot ziens'], main: ['Hallo', 'Tot ziens'], side: null, tip: [0, 0], clash: null, n: 0 };
const WORDS: [string[], string[]] = [['Goedemorgen', 'Dag allemaal', 'Welkom'], ['Hoi', 'Hé daar', 'Hallootjes']];
const ENDS: [string[], string[]] = [['Tot morgen', 'Dag', 'Fijne dag'], ['Doei', 'De mazzel', 'Later']];

/** Bouw een geschiedenis met een tak, en voeg hem samen. */
export function Branches() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [s, setS] = useState<Repo>(START);
  const W = Math.min(w, 460), gap = Math.min(48, (W - 40) / 8), x = (i: number) => 22 + i * gap, y = (l: number) => (l ? 104 : 44), full = s.nodes.length >= 9;
  const change = (lane: 0 | 1, line: 0 | 1) => setS((o) => { const cur = (lane ? o.side : o.main)!, set = (line ? ENDS : WORDS)[lane], next = cur.slice() as Lines; next[line] = set[(set.indexOf(cur[line]) + 1) % set.length]; const id = o.nodes.length, tip = o.tip.slice() as [number, number]; const node = { lane, from: [tip[lane]], label: `${line + 1}` }; tip[lane] = id; return { ...o, nodes: [...o.nodes, node], tip, ...(lane ? { side: next } : { main: next }), n: o.n + 1 }; });
  const fork = () => setS((o) => ({ ...o, side: o.main.slice() as Lines, base: o.main.slice() as Lines, tip: [o.tip[0], o.tip[0]] }));
  const finish = (o: Repo, m: Lines): Repo => ({ ...o, nodes: [...o.nodes, { lane: 0, from: [o.tip[0], o.tip[1]], label: 'samen' }], main: m, base: m, side: null, tip: [o.nodes.length, o.nodes.length], clash: null });
  const merge = (pick?: 0 | 1) => setS((o) => { const m = o.main.slice() as Lines; for (const i of [0, 1] as const) { const a = o.main[i], b = o.side![i]; if (a === b || b === o.base[i]) continue; if (a === o.base[i]) m[i] = b; else if (pick === undefined) return { ...o, clash: i }; else m[i] = pick ? b : a; } return finish(o, m); });
  const box = (t: string, l: Lines | null, c: string) => <div style={{ flex: 1, minWidth: 130, padding: '6px 10px', borderRadius: 10, border: `2px solid ${l ? c : 'var(--line)'}`, background: 'var(--paper)', fontSize: 14 }}><b style={{ color: l ? c : 'var(--ink-3)' }}>{t}</b>{l ? l.map((v, i) => <div key={i} style={{ fontFamily: 'var(--mono)', background: s.clash === i ? 'color-mix(in srgb, var(--red) 22%, transparent)' : undefined }}>{i + 1}: {v}</div>) : <div style={{ color: 'var(--ink-2)' }}>bestaat niet</div>}</div>;
  return (
    <Frame caption="Elke stip is een momentopname. Het cijfer is de regel die veranderde. Boven loopt main, onder jouw tak. Bij samenvoegen kijkt Git per regel wie er iets veranderd heeft sinds het splitsen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={134} role="img" aria-label={`Geschiedenis met ${s.nodes.length} momentopnames`}>
          {s.nodes.map((n, i) => n.from.map((f) => { const a = s.nodes[f]; return <path key={`${i}-${f}`} d={`M${x(f)} ${y(a.lane)}C${x(f) + gap * 0.6} ${y(a.lane)} ${x(i) - gap * 0.6} ${y(n.lane)} ${x(i)} ${y(n.lane)}`} fill="none" stroke={n.lane || a.lane ? 'var(--red)' : 'var(--blue)'} strokeWidth={3} />; }))}
          {s.side && s.tip[1] === s.tip[0] && <text x={x(s.tip[0])} y={y(1) + 4} textAnchor="middle" fontSize={12}>tak begint</text>}
          {s.nodes.map((n, i) => <g key={i}><circle cx={x(i)} cy={y(n.lane)} r={12} fill={n.lane ? 'var(--red)' : 'var(--blue)'} stroke="var(--paper)" strokeWidth={3} />{n.label.length > 1 ? <text x={x(i)} y={y(n.lane) - 18} textAnchor="middle" fontSize={12}>{n.label}</text> : <text x={x(i)} y={y(n.lane) + 4} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--paper)' }}>{n.label}</text>}</g>)}
        </svg>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{box('main', s.main, 'var(--blue)')}{box('jouw tak', s.side, 'var(--red)')}</div>
      <div className="readout" aria-live="polite">{s.clash !== null ? <span><b className="r">Conflict</b> in regel {s.clash + 1}: allebei veranderd. Jij kiest.</span> : <span>momentopnames <b>{s.nodes.length}</b></span>}</div>
      <div className="seg">
        {s.clash !== null ? <><button onClick={() => merge(0)}>Houd die van main</button><button onClick={() => merge(1)}>Houd die van jouw tak</button></> : <>
          {!s.side && <button disabled={full} onClick={fork}>Begin een tak</button>}
          <button disabled={full} onClick={() => change(0, 0)}>main: regel 1</button><button disabled={full} onClick={() => change(0, 1)}>main: regel 2</button>
          {s.side && <><button disabled={full} onClick={() => change(1, 0)}>tak: regel 1</button><button disabled={full} onClick={() => change(1, 1)}>tak: regel 2</button><button disabled={s.tip[1] === s.tip[0] || s.nodes[s.tip[1]].lane === 0} onClick={() => merge()}>Voeg samen</button></>}
        </>}
        <button onClick={() => setS(START)}>Opnieuw</button>
      </div>
    </Frame>
  );
}
