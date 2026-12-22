import { useState, type CSSProperties, type ReactNode } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Datastructuren.

const nl = (v: number, d = 0) => v.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });

const cell = (on: boolean, color = 'var(--red)', extra?: CSSProperties): CSSProperties => ({ minHeight: 34, display: 'grid', placeItems: 'center', borderRadius: 6, border: `2px solid ${on ? color : 'var(--line)'}`, background: on ? color : 'var(--paper)', color: on ? 'var(--paper)' : 'var(--ink)', font: '700 14px var(--mono)', ...extra });

const Say = ({ children }: { children: ReactNode }) => <div aria-live="polite" style={{ minHeight: 44, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: '4px solid var(--red)', margin: '10px 0', fontSize: 14.5 }}>{children}</div>;

// ---------- geheugen: array en gekoppelde lijst ----------

const SPOTS = [18, 3, 26, 9, 14, 29, 22, 6], NEW = [7, 41, 16];

/** Hetzelfde rijtje, op twee manieren in het geheugen. */
export function MemoryGrid({ m0 = 'array' }: { m0?: 'array' | 'keten' }) {
  const start = [12, 5, 30, 8, 21];
  const [mode, setMode] = useState(m0);
  const [vals, setVals] = useState(start);
  const [i, setI] = useState(3);
  const [act, setAct] = useState<'lees' | 'voor' | null>(null);
  const n = vals.length, arr = mode === 'array';
  // het voorste element van de keten staat op de laatst uitgedeelde plek
  const at = vals.map((_, k) => SPOTS[n - 1 - k]);
  const mem: Record<number, { t: ReactNode; on: boolean; ptr?: boolean }> = {};
  if (arr) vals.forEach((v, k) => { mem[8 + k] = { t: v, on: act === 'voor' || (act === 'lees' && k === i) }; });
  else vals.forEach((v, k) => { const on = (act === 'lees' && k <= i) || (act === 'voor' && k === 0); mem[at[k]] = { t: v, on }; mem[at[k] + 1] = { t: k === n - 1 ? 'eind' : `→${100 + at[k + 1]}`, on: on && !(act === 'lees' && k === i), ptr: true }; });
  const steps = act === null ? 0 : act === 'lees' ? (arr ? 1 : i + 1) : arr ? n : 1;
  const reset = (v = vals) => { setVals(v); setAct(null); };
  return (
    <Frame caption={arr ? 'Een array: alles staat netjes naast elkaar. Elk hokje heeft een adres.' : 'Een gekoppelde lijst: elk element staat ergens, met het adres van het volgende erbij.'}>
      <Seg options={[{ v: 'array', label: 'array' }, { v: 'keten', label: 'gekoppelde lijst' }]} value={mode} onChange={(v) => { setMode(v); setAct(null); }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 3, margin: '10px 0' }} role="img" aria-label={`Geheugen met ${vals.join(', ')}`}>
        {Array.from({ length: 32 }, (_, k) => { const c = mem[k]; return <div key={k} style={{ textAlign: 'center' }}><div style={cell(!!c?.on, 'var(--red)', { minHeight: 32, padding: 0, fontSize: c?.ptr ? 10.5 : 14, ...(c && !c.on ? { borderColor: 'var(--blue)' } : null), ...(c ? null : { opacity: 0.45 }) })}>{c?.t ?? ''}</div><div style={{ font: '500 10px var(--mono)', color: 'var(--ink-3)' }}>{100 + k}</div></div>; })}
      </div>
      <Say>{act === null ? 'Kies wat je wilt doen.' : act === 'lees' ? (arr ? <>Adres 108 + {i} = {108 + i}. Daar staat <b>{vals[i]}</b>. Meteen raak.</> : <>Begin op {100 + at[0]} en volg de adressen. Na {i + 1} {i ? 'hokjes' : 'hokje'} ben je bij <b>{vals[i]}</b>.</>) : arr ? <>Alles moest <b>één opschuiven</b> om vooraan plaats te maken.</> : <>Het nieuwe element staat op een vrije plek, en wijst naar het oude begin. De rest <b>blijft staan</b>.</>}</Say>
      <div className="readout"><span>{act === 'voor' ? 'elementen geschreven' : 'elementen bekeken'} <b className="r">{steps}</b></span><span>lengte <b>{n}</b></span></div>
      <div className="controls"><Slider id="mem-i" label="plek (we tellen vanaf 0)" value={i} min={0} max={n - 1} step={1} onChange={(v) => { setI(v); setAct(null); }} show={String(i)} /></div>
      <div className="seg"><button onClick={() => setAct('lees')}>Lees plek {i}</button><button disabled={n >= 8} onClick={() => { setVals([NEW[n - 5] ?? 1, ...vals]); setAct('voor'); }}>Zet er vooraan een bij</button><button onClick={() => { reset(start); setI(3); }}>Opnieuw</button></div>
    </Frame>
  );
}

/** Wat kost elke toevoeging aan een groeiende array? */
export function GrowCost() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(20);
  const [dbl, setDbl] = useState(1);
  const cost: number[] = []; let cap = 1;
  for (let k = 0; k < n; k++) { let c = 1; if (k === cap) { c += k; cap = dbl ? cap * 2 : cap + 1; } cost.push(c); }
  const total = cost.reduce((a, b) => a + b, 0), W = Math.min(w, 480), H = 190, x0 = 30, bw = (W - x0 - 4) / 64, y = (v: number) => H - 22 - (v / 65) * (H - 34);
  return (
    <Frame caption="Elke balk is één toevoeging. Blauw is het schrijven van het nieuwe element, rood is het verhuizen van alle oude naar een grotere plek.">
      <Seg options={[{ v: 0, label: 'telkens 1 plek erbij' }, { v: 1, label: 'telkens verdubbelen' }]} value={dbl} onChange={setDbl} />
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Kosten van ${n} toevoegingen, samen ${total}`} style={{ width: W }}>
          {[0, 20, 40, 60].map((v) => <g key={v}><line x1={x0} x2={W - 4} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={x0 - 6} y={y(v) + 4} textAnchor="end" fontSize={11}>{v}</text></g>)}
          {cost.map((c, k) => <g key={k}><rect x={x0 + k * bw} width={Math.max(1, bw - 1)} y={y(1)} height={y(0) - y(1)} fill="var(--blue)" />{c > 1 && <rect x={x0 + k * bw} width={Math.max(1, bw - 1)} y={y(c)} height={y(1) - y(c)} fill="var(--red)" />}</g>)}
          <text x={(W + x0) / 2} y={H - 5} textAnchor="middle" fontSize={11.5}>toevoeging 1 tot en met {n}</text>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>samen <b>{nl(total)}</b> keer schrijven</span><span>gemiddeld <b className="r">{nl(total / n, 2)}</b> per toevoeging</span></div>
      <div className="controls"><Slider id="gr-n" label="aantal toevoegingen" value={n} min={1} max={64} step={1} onChange={setN} show={String(n)} /></div>
    </Frame>
  );
}

// ---------- stapel en wachtrij ----------

/** Dezelfde invoer in een stapel en in een wachtrij. */
export function StackQueue() {
  const init = { s: [1, 2, 3], q: [1, 2, 3], so: [] as number[], qo: [] as number[], k: 4 };
  const [v, setV] = useState(init);
  const col = (t: string, a: number[], out: number[], top: boolean) => (
    <div>
      <div style={{ textAlign: 'center', fontWeight: 700, marginBottom: 6 }}>{t}</div>
      <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, height: 226, padding: 5, borderRadius: 10, border: '2px solid var(--ink-3)', borderTop: 'none', ...(top ? null : { borderBottom: 'none' }) }}>
        {a.map((n, i) => { const next = top ? i === a.length - 1 : i === 0; return <div key={n} style={{ height: 28, borderRadius: 6, display: 'grid', placeItems: 'center', font: '700 15px var(--mono)', background: next ? 'var(--red)' : 'var(--paper)', color: next ? 'var(--paper)' : 'var(--ink)', border: '2px solid var(--red)' }}>{n}</div>; })}
      </div>
      <div style={{ textAlign: 'center', fontSize: 13, margin: '6px 0', color: 'var(--ink-2)' }}>{top ? 'eruit: aan de bovenkant' : 'eruit: aan de onderkant'}</div>
      <div style={{ minHeight: 24, textAlign: 'center', font: '700 15px var(--mono)' }}>{out.join(' ') || '…'}</div>
    </div>
  );
  return (
    <Frame caption="Nieuwe komen er in beide gevallen bovenop. Rood is wie er als eerste uit gaat. Onderaan staat wat er al uit is.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, maxWidth: 380 }}>{col('stapel', v.s, v.so, true)}{col('wachtrij', v.q, v.qo, false)}</div>
      <div className="seg"><button disabled={v.s.length >= 7} onClick={() => setV({ ...v, s: [...v.s, v.k], q: [...v.q, v.k], k: v.k + 1 })}>Zet {v.k} erin</button><button disabled={!v.s.length} onClick={() => setV({ ...v, s: v.s.slice(0, -1), q: v.q.slice(1), so: [...v.so, v.s[v.s.length - 1]], qo: [...v.qo, v.q[0]] })}>Haal er een uit</button><button onClick={() => setV(init)}>Opnieuw</button></div>
    </Frame>
  );
}

const PAIR: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

/** Haakjes controleren met een stapel, teken voor teken. */
export function BracketCheck() {
  const [txt, setTxt] = useState('{[()]()}');
  const [k, setK] = useState(0);
  const st: string[] = []; let bad = '', msg: ReactNode = 'Druk op "Volgende teken".';
  for (let i = 0; i < k && !bad; i++) { const c = txt[i], t = st[st.length - 1]; if ('([{'.includes(c)) { st.push(c); msg = <>Een openhaakje: <b>{c}</b> gaat op de stapel.</>; } else if (!t) bad = `Er is een ${c}, maar de stapel is leeg.`; else if (t !== PAIR[c]) bad = `Er is een ${c}, maar bovenop ligt ${t}. Dat past niet.`; else { st.pop(); msg = <><b>{c}</b> past bij de bovenste. Die gaat eraf.</>; } }
  const done = k >= txt.length;
  if (!bad && done) { if (st.length) bad = `Klaar, maar er ligt nog ${st.length === 1 ? 'een haakje' : `${st.length} haakjes`} op de stapel.`; else msg = <b style={{ color: 'var(--blue)' }}>Klaar, en de stapel is leeg. Alles klopt!</b>; }
  return (
    <Frame caption="Openhaakjes gaan op de stapel. Een sluithaakje moet passen bij wat er bovenop ligt.">
      <Seg options={['{[()]()}', '([)]', '(()', '())'].map((t) => ({ v: t, label: <span style={{ fontFamily: 'var(--mono)' }}>{t}</span> }))} value={txt} onChange={(v) => { setTxt(v); setK(0); }} />
      <div style={{ display: 'flex', gap: 4, margin: '14px 0' }}>{Array.from(txt).map((c, i) => <div key={i} style={{ ...cell(i === k - 1, bad ? 'var(--red)' : 'var(--blue)'), width: 34, opacity: i < k - 1 ? 0.45 : 1, fontSize: 18 }}>{c}</div>)}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 40 }}><span style={{ fontSize: 14 }}>stapel:</span>{st.length ? st.map((c, i) => <div key={i} style={{ ...cell(false), width: 32, fontSize: 18, borderColor: i === st.length - 1 ? 'var(--red)' : 'var(--ink-3)' }}>{c}</div>) : <span style={{ color: 'var(--ink-3)' }}>leeg</span>}{st.length > 0 && <span style={{ fontSize: 13, color: 'var(--ink-2)' }}>← bovenop</span>}</div>
      <Say>{bad ? <b style={{ color: 'var(--red)' }}>{bad}</b> : msg}</Say>
      <div className="seg"><button disabled={done || !!bad} onClick={() => setK(k + 1)}>Volgende teken</button><button onClick={() => setK(0)}>Opnieuw</button></div>
    </Frame>
  );
}

/** Een wachtrij in een vaste cirkel van acht plekken. */
export function RingBuffer() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [v, setV] = useState({ b: 0, items: ['A', 'B', 'C'], k: 3 });
  const n = v.items.length, W = Math.min(w, 320), R = W / 2 - 34, c = W / 2, end = (v.b + n) % 8;
  const pos = (i: number, r: number): [number, number] => { const a = (i / 8) * 2 * Math.PI - Math.PI / 2; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
  return (
    <Frame caption="Acht vaste plekken in een kring. Er wordt nooit iets opgeschoven: alleen de twee wijzers lopen rond.">
      <div ref={ref}>
        <svg className="fig" width={W} height={W} role="img" aria-label={`Wachtrij met ${v.items.join(', ') || 'niets'}`} style={{ width: W }}>
          {Array.from({ length: 8 }, (_, i) => { const [x, y] = pos(i, R), k = (i - v.b + 8) % 8, on = k < n; return <g key={i}><circle cx={x} cy={y} r={23} fill={on ? (k === 0 ? 'var(--red)' : 'var(--red-fill)') : 'var(--paper)'} stroke={on ? 'var(--red)' : 'var(--line)'} strokeWidth={2} /><text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={700} style={{ fill: on ? (k === 0 ? 'var(--paper)' : 'var(--ink)') : 'var(--ink-3)' }}>{on ? v.items[k] : ''}</text><text x={pos(i, R - 34)[0]} y={pos(i, R - 34)[1] + 4} textAnchor="middle" fontSize={11.5}>{i}</text></g>; })}
          <text x={c} y={c - 8} textAnchor="middle" fontSize={14} style={{ fill: 'var(--red)' }}>voorste: plek {v.b}</text>
          <text x={c} y={c + 14} textAnchor="middle" fontSize={14} style={{ fill: 'var(--blue)' }}>{n === 8 ? 'vol!' : `volgende vrije: ${end}`}</text>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>in de rij <b>{n}</b></span><span>(voorste + aantal) mod 8 is <b className="bl">{v.b} + {n} → {end}</b></span></div>
      <div className="seg"><button disabled={n >= 8} onClick={() => setV({ ...v, items: [...v.items, String.fromCharCode(65 + (v.k % 26))], k: v.k + 1 })}>Achteraan erbij</button><button disabled={!n} onClick={() => setV({ ...v, items: v.items.slice(1), b: (v.b + 1) % 8 })}>Voorste eruit</button><button onClick={() => setV({ b: 0, items: ['A', 'B', 'C'], k: 3 })}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- hashtabel met doorschuiven ----------

const M = 11, KEYS = [15, 26, 37, 5, 8, 19, 40, 2];

/** Bezet? Probeer de plek ernaast. Met en zonder grafsteen bij het weghalen. */
export function Probing() {
  const empty = Array<number | 'x' | null>(M).fill(null);
  const put = (s: (number | 'x' | null)[], k: number) => { const path: number[] = []; let grave = -1; for (let j = 0; j < M; j++) { const p = (k + j) % M; path.push(p); if (s[p] === k) return { s, path, new: false }; if (s[p] === 'x' && grave < 0) grave = p; if (s[p] === null) { const t = s.slice(); t[grave >= 0 ? grave : p] = k; return { s: t, path, new: true }; } } const t = s.slice(); if (grave >= 0) t[grave] = k; return { s: t, path, new: grave >= 0 }; };
  const first = [15, 26, 37].reduce((s, k) => put(s, k).s, empty);
  const [st, setSt] = useState(first);
  const [k, setK] = useState(26);
  const [stone, setStone] = useState(0);
  const [act, setAct] = useState<{ path: number[]; msg: ReactNode } | null>(null);
  const look = () => { const path: number[] = []; for (let j = 0; j < M; j++) { const p = (k + j) % M; path.push(p); if (st[p] === k) return { path, hit: p }; if (st[p] === null) break; } return { path, hit: -1 }; };
  const base = <>{k} mod {M} = <b>{k % M}</b>. </>, really = st.includes(k);
  const n = st.filter((v) => typeof v === 'number').length;
  return (
    <Frame caption="Een tabel met 11 plekken. De eerste keus is de rest bij delen door 11. Is die bezet, dan de plek ernaast, enzovoort. Een kruis is een grafsteen: hier stond ooit iets.">
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${M}, 1fr)`, gap: 2 }} role="img" aria-label={`Tabel: ${st.map((v) => (v === null ? 'leeg' : v === 'x' ? 'grafsteen' : v)).join(', ')}`}>
        {st.map((v, i) => { const s = act?.path.indexOf(i) ?? -1; return <div key={i} style={{ textAlign: 'center' }}><div style={{ height: 16, font: '700 11px var(--mono)', color: 'var(--red)' }}>{s >= 0 ? s + 1 : ''}</div><div style={{ ...cell(false), fontSize: 13, minHeight: 38, borderColor: s >= 0 ? 'var(--red)' : v === null ? 'var(--line)' : 'var(--ink-3)', background: typeof v === 'number' ? 'var(--blue-fill)' : 'var(--paper)' }}>{v === 'x' ? '✗' : v ?? ''}</div><div style={{ font: '500 11px var(--mono)', color: 'var(--ink-3)' }}>{i}</div></div>; })}
      </div>
      <Say>{act ? act.msg : 'Kies een sleutel, en zet hem erin of zoek hem op.'}</Say>
      <div className="readout"><span>sleutels <b>{n}</b> van {M}</span><span>plekken bekeken <b className="r">{act?.path.length ?? 0}</b></span></div>
      <div className="seg" role="group" aria-label="Kies een sleutel">{KEYS.map((v) => <button key={v} aria-pressed={v === k} onClick={() => { setK(v); setAct(null); }}>{v}</button>)}</div>
      <div className="seg">
        <button onClick={() => { const r = put(st, k); setSt(r.s); setAct({ path: r.path, msg: <>{base}{r.new ? 'Geplaatst op de eerste vrije plek.' : 'Die stond er al.'}</> }); }}>Zet {k} erin</button>
        <button onClick={() => { const r = look(); setAct({ path: r.path, msg: <>{base}{r.hit >= 0 ? <b style={{ color: 'var(--blue)' }}>Gevonden op plek {r.hit}.</b> : really ? <b style={{ color: 'var(--red)' }}>Een lege plek, dus "niet gevonden". Maar hij staat er wél!</b> : 'Een lege plek: deze sleutel zit er niet in.'}</> }); }}>Zoek {k}</button>
        <button onClick={() => { const r = look(); if (r.hit < 0) { setAct({ path: r.path, msg: <>{base}Niet gevonden, dus er is niets om weg te halen.</> }); return; } setSt(st.map((v, i) => (i === r.hit ? (stone ? 'x' : null) : v))); setAct({ path: r.path, msg: <>{base}Weggehaald. {stone ? 'Er blijft een grafsteen staan.' : 'De plek is weer helemaal leeg.'}</> }); }}>Haal {k} weg</button>
      </div>
      <Seg options={[{ v: 0, label: 'plek leeg achterlaten' }, { v: 1, label: 'grafsteen achterlaten' }]} value={stone} onChange={(v) => { setStone(v); setSt(first); setAct(null); }} />
    </Frame>
  );
}

// ---------- binaire zoekboom ----------

type Node = { k: number; l: Node | null; r: Node | null } | null;
const hgt = (t: Node): number => (t ? 1 + Math.max(hgt(t.l), hgt(t.r)) : 0);
const rotR = (t: NonNullable<Node>): NonNullable<Node> => { const l = t.l!; return { k: l.k, l: l.l, r: { k: t.k, l: l.r, r: t.r } }; };
const rotL = (t: NonNullable<Node>): NonNullable<Node> => { const r = t.r!; return { k: r.k, l: { k: t.k, l: t.l, r: r.l }, r: r.r }; };
function fix(t: NonNullable<Node>): NonNullable<Node> {
  const b = hgt(t.l) - hgt(t.r);
  if (b > 1) return rotR(hgt(t.l!.l) >= hgt(t.l!.r) ? t : { ...t, l: rotL(t.l!) });
  if (b < -1) return rotL(hgt(t.r!.r) >= hgt(t.r!.l) ? t : { ...t, r: rotR(t.r!) });
  return t;
}
const ins = (t: Node, k: number, avl: boolean): NonNullable<Node> => { if (!t) return { k, l: null, r: null }; if (k === t.k) return t; const u = k < t.k ? { ...t, l: ins(t.l, k, avl) } : { ...t, r: ins(t.r, k, avl) }; return avl ? fix(u) : u; };
const del = (t: Node, k: number, avl: boolean): Node => { if (!t) return null; let u: NonNullable<Node>; if (k < t.k) u = { ...t, l: del(t.l, k, avl) }; else if (k > t.k) u = { ...t, r: del(t.r, k, avl) }; else if (!t.l) return t.r; else if (!t.r) return t.l; else { let s = t.r; while (s.l) s = s.l; u = { k: s.k, l: t.l, r: del(t.r, s.k, avl) }; } return avl ? fix(u) : u; };
const pre = (t: Node): number[] => (t ? [t.k, ...pre(t.l), ...pre(t.r)] : []);
const MIX = [40, 20, 60, 10, 30, 50, 70], SORTED = [10, 20, 30, 40, 50, 60, 70];
const build = (a: number[], avl: boolean) => a.reduce<Node>((t, k) => ins(t, k, avl), null);

/** Klein naar links, groot naar rechts. Eventueel met rechtzetten. */
export function SearchTree({ s0 = 'mix', a0 = 0 }: { s0?: 'mix' | 'op'; a0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [avl, setAvl] = useState(a0);
  const [t, setT] = useState<Node>(() => build(s0 === 'mix' ? MIX : SORTED, !!a0));
  const [v, setV] = useState(35);
  const [act, setAct] = useState<{ path: number[]; msg: ReactNode } | null>(null);
  const trail = (u: Node, k: number) => { const p: number[] = []; while (u) { p.push(u.k); if (u.k === k) return { p, hit: true }; u = k < u.k ? u.l : u.r; } return { p, hit: false }; };
  const list: { k: number; d: number; pk: number | null }[] = [];
  const walk = (u: Node, d: number, pk: number | null) => { if (!u) return; walk(u.l, d + 1, u.k); list.push({ k: u.k, d, pk }); walk(u.r, d + 1, u.k); };
  walk(t, 0, null);
  const h = hgt(t), W = Math.min(w, 480), r = Math.min(17, W / 2 / Math.max(list.length, 9)), dy = Math.min(50, 300 / Math.max(h, 1)), H = Math.max(1, h) * dy + 14, X = (i: number) => ((i + 0.5) / list.length) * W, Y = (d: number) => 22 + d * dy;
  const load = (a: number[], on = !!avl) => { setT(build(a, on)); setAct(null); };
  return (
    <Frame caption="Links van een knoop staat alles wat kleiner is, rechts alles wat groter is. Rood is het pad dat werd bekeken.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Zoekboom met ${list.map((q) => q.k).join(', ')}, hoogte ${h}`} style={{ width: W }}>
          {list.map((q, i) => { if (q.pk === null) return null; const j = list.findIndex((z) => z.k === q.pk), on = act?.path.includes(q.k) && act.path.includes(q.pk); return <line key={'l' + q.k} x1={X(i)} y1={Y(q.d)} x2={X(j)} y2={Y(list[j].d)} stroke={on ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={on ? 4 : 2} />; })}
          {list.map((q, i) => { const on = act?.path.includes(q.k); return <g key={q.k}><circle cx={X(i)} cy={Y(q.d)} r={r} fill={on ? 'var(--red)' : 'var(--paper)'} stroke={on ? 'var(--red)' : 'var(--ink)'} strokeWidth={2} /><text x={X(i)} y={Y(q.d) + 4.5} textAnchor="middle" fontSize={r > 14 ? 13.5 : 12} fontWeight={700} style={{ fill: on ? 'var(--paper)' : 'var(--ink)' }}>{q.k}</text></g>; })}
        </svg>
      </div>
      <Say>{act?.msg ?? 'Kies een getal en zoek het op, of zet het erin.'}</Say>
      <div className="readout"><span>getallen <b>{list.length}</b></span><span>hoogte <b className="r">{h}</b></span></div>
      <div className="controls"><Slider id="zb-v" label="getal" value={v} min={1} max={99} step={1} onChange={(q) => { setV(q); setAct(null); }} show={String(v)} /></div>
      <div className="seg">
        <button onClick={() => { const q = trail(t, v); setAct({ path: q.p, msg: q.hit ? <><b>{v}</b> gevonden na {q.p.length} {q.p.length === 1 ? 'vergelijking' : 'vergelijkingen'}.</> : <><b>{v}</b> zit er niet in. Dat weet je na {q.p.length} {q.p.length === 1 ? 'vergelijking' : 'vergelijkingen'}.</> }); }}>Zoek {v}</button>
        <button disabled={list.length >= 12} onClick={() => { const q = trail(t, v), u = ins(t, v, !!avl); setT(u); setAct({ path: [...q.p, v], msg: q.hit ? <><b>{v}</b> stond er al.</> : <><b>{v}</b> toegevoegd, onder aan het pad.{avl && pre(u).join() !== pre(ins(t, v, false)).join() ? ' Daarna is de boom rechtgezet.' : ''}</> }); }}>Zet {v} erin</button>
        <button onClick={() => { const q = trail(t, v); setT(del(t, v, !!avl)); setAct({ path: q.hit ? [] : q.p, msg: q.hit ? <><b>{v}</b> is weg. De boom klopt nog steeds.</> : <><b>{v}</b> zat er niet in.</> }); }}>Haal {v} weg</button>
      </div>
      <div className="seg"><button onClick={() => load(MIX)}>7 getallen door elkaar</button><button onClick={() => load(SORTED)}>7 getallen op volgorde</button></div>
      <Seg options={[{ v: 0, label: 'niets rechtzetten' }, { v: 1, label: 'zelf rechtzetten' }]} value={avl} onChange={(q) => { setAvl(q); setT(build(pre(t), !!q)); setAct(null); }} />
    </Frame>
  );
}

// ---------- heap ----------

/** Een boom in een array: de kleinste altijd bovenaan. */
export function HeapTree() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const first = [3, 8, 5, 12, 9, 7, 20];
  const [a, setA] = useState(first);
  const [v, setV] = useState(4);
  const [path, setPath] = useState<number[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const [msg, setMsg] = useState<ReactNode>('Zet er een getal bij, of haal de kleinste eruit.');
  const add = () => { const b = [...a, v]; let i = b.length - 1; const p = [i]; while (i > 0 && b[(i - 1) >> 1] > b[i]) { const q = (i - 1) >> 1; [b[i], b[q]] = [b[q], b[i]]; i = q; p.push(i); } setA(b); setPath(p); setSel(null); setMsg(<><b>{v}</b> begon achteraan en is {p.length - 1} keer omhoog gewisseld.</>); };
  const pop = () => { const m = a[0], b = a.slice(0, -1); if (!b.length) { setA([]); setPath([]); setMsg(<><b>{m}</b> eruit. Nu is hij leeg.</>); return; } const last = a[a.length - 1]; b[0] = last; let i = 0; const p = [0]; for (;;) { let c = 2 * i + 1; if (c >= b.length) break; if (c + 1 < b.length && b[c + 1] < b[c]) c++; if (b[c] >= b[i]) break; [b[i], b[c]] = [b[c], b[i]]; i = c; p.push(i); } setA(b); setPath(p); setSel(null); setMsg(<><b>{m}</b> eruit. De achterste ({last}) kwam bovenaan en is {p.length - 1} keer omlaag gewisseld.</>); };
  const W = Math.min(w, 480), d = (i: number) => Math.floor(Math.log2(i + 1)), h = a.length ? d(a.length - 1) + 1 : 1, H = h * 54 + 4, X = (i: number) => { const q = d(i); return ((i + 1 - 2 ** q + 0.5) / 2 ** q) * W; }, Y = (i: number) => 24 + d(i) * 54, r = Math.min(18, W / 18);
  const kin = sel === null ? [] : [(sel - 1) >> 1, 2 * sel + 1, 2 * sel + 2].filter((i) => i >= 0 && i < a.length);
  const tone = (i: number) => (i === sel ? 'var(--blue)' : kin.includes(i) ? 'var(--warn)' : path.includes(i) ? 'var(--red)' : 'var(--ink-3)');
  return (
    <Frame caption="Boven: als boom. Onder: precies hetzelfde, als array. Tik op een getal om zijn ouder en kinderen te zien (oranje rand).">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Heap: ${a.join(', ')}`} style={{ width: W }}>
          {a.map((_, i) => { if (!i) return null; const q = (i - 1) >> 1, on = path.includes(i) && path.includes(q); return <line key={i} x1={X(i)} y1={Y(i)} x2={X(q)} y2={Y(q)} stroke={on ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={on ? 4 : 2} />; })}
          {a.map((q, i) => <g key={i} role="button" aria-label={`Plek ${i}, waarde ${q}`} onClick={() => setSel(sel === i ? null : i)} style={{ cursor: 'pointer' }}><circle cx={X(i)} cy={Y(i)} r={Math.max(r, 22)} fill="transparent" /><circle cx={X(i)} cy={Y(i)} r={r} fill="var(--paper)" stroke={tone(i)} strokeWidth={3} /><text x={X(i)} y={Y(i) + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: 'var(--ink)' }}>{q}</text></g>)}
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(8, Math.min(a.length, 8))}, 1fr)`, gap: 3, margin: '8px 0' }}>{a.map((q, i) => <div key={i} style={{ textAlign: 'center' }}><div style={{ ...cell(false), minHeight: 32, borderColor: tone(i), borderWidth: 3 }}>{q}</div><div style={{ font: '500 11px var(--mono)', color: 'var(--ink-3)' }}>{i}</div></div>)}</div>
      <Say>{sel !== null && a[sel] !== undefined ? <>Plek {sel}. {sel > 0 ? <>Ouder: ({sel} − 1) : 2, naar beneden afgerond, is plek {(sel - 1) >> 1}. </> : 'Dit is de top. '}Kinderen: plek {2 * sel + 1} en {2 * sel + 2}{2 * sel + 1 >= a.length ? ' (die zijn er niet)' : ''}.</> : msg}</Say>
      <div className="controls"><Slider id="hp-v" label="nieuw getal" value={v} min={1} max={30} step={1} onChange={setV} show={String(v)} /></div>
      <div className="seg"><button disabled={a.length >= 15} onClick={add}>Zet {v} erin</button><button disabled={!a.length} onClick={pop}>Haal de kleinste eruit</button><button onClick={() => { setA(first); setPath([]); setSel(null); setMsg('Zet er een getal bij, of haal de kleinste eruit.'); }}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- union-find ----------

const LET = 'ABCDEFGH';

/** Groepen samenvoegen door naar een baas te wijzen. */
export function UnionFind({ g0 = 0 }: { g0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const fresh = Array.from(LET, (_, i) => i);
  const [p, setP] = useState(fresh);
  const [sel, setSel] = useState<number | null>(null);
  const [size, setSize] = useState(g0);
  const [msg, setMsg] = useState<ReactNode>('Tik op twee letters om hun groepen samen te voegen.');
  const [path, setPath] = useState<number[]>([]);
  const up = (q: number[], i: number) => { const t = [i]; while (q[i] !== i) { i = q[i]; t.push(i); } return t; };
  const count = (q: number[], r: number) => q.filter((_, i) => { const t = up(q, i); return t[t.length - 1] === r; }).length;
  const join = (q: number[], a: number, b: number) => { const ta = up(q, a), tb = up(q, b); let ra = ta[ta.length - 1], rb = tb[tb.length - 1]; if (ra === rb) return { q, ra, rb, same: true, ta, tb }; if (size && count(q, ra) > count(q, rb)) [ra, rb] = [rb, ra]; const z = q.slice(); z[ra] = rb; return { q: z, ra, rb, same: false, ta, tb }; };
  const tap = (i: number) => {
    if (sel === null) { setSel(i); setPath([]); setMsg(<><b>{LET[i]}</b> gekozen. Tik nu op een tweede letter, of zoek zijn baas op.</>); return; }
    if (sel === i) { setSel(null); setMsg('Tik op twee letters om hun groepen samen te voegen.'); return; }
    const j = join(p, sel, i); setP(j.q); setSel(null); setPath([...j.ta, ...j.tb]);
    setMsg(j.same ? <>{LET[sel]} en {LET[i]} hebben allebei baas <b>{LET[j.ra]}</b>. Ze zaten al in dezelfde groep.</> : <>Baas <b>{LET[j.ra]}</b> wijst vanaf nu naar baas <b>{LET[j.rb]}</b>.</>);
  };
  const kids = (r: number) => p.flatMap((q, i) => (q === r && i !== r ? [i] : []));
  const pos: Record<number, [number, number]> = {}; let leaf = 0;
  const lay = (r: number, d: number): number => { const c = kids(r).map((i) => lay(i, d + 1)); const x = c.length ? (c[0] + c[c.length - 1]) / 2 : leaf++; pos[r] = [x, d]; return x; };
  p.forEach((q, i) => { if (q === i) lay(i, 0); });
  const deep = Math.max(...Object.values(pos).map((q) => q[1])), W = Math.min(w, 480), dy = deep > 4 ? 40 : 52, H = Math.max(3, deep + 1) * dy + 10, X = (i: number) => ((pos[i][0] + 0.5 + (8 - leaf) / 2) / 8) * W, Y = (i: number) => 26 + pos[i][1] * dy, r = Math.min(17, W / 19);
  const groups = p.filter((q, i) => q === i).length;
  return (
    <Frame caption="Een pijl wijst naar iemands baas. Wie naar niemand wijst (gevuld), is de baas van de groep.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${groups} groepen, diepte ${deep}`} style={{ width: W }}>
          {p.map((q, i) => { if (q === i) return null; const dx = X(q) - X(i), ey = Y(q) - Y(i), L = Math.hypot(dx, ey), x2 = X(q) - (dx / L) * (r + 4), y2 = Y(q) - (ey / L) * (r + 4), on = path.includes(i) && path.includes(q); return <g key={i}><line x1={X(i)} y1={Y(i)} x2={x2} y2={y2} stroke={on ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={on ? 3.5 : 2} /><path d="M2 0L-8 -5V5Z" transform={`translate(${x2} ${y2}) rotate(${(Math.atan2(ey, dx) * 180) / Math.PI})`} fill={on ? 'var(--red)' : 'var(--ink-3)'} /></g>; })}
          {p.map((q, i) => { const boss = q === i, on = sel === i; return <g key={i} role="button" aria-label={`Letter ${LET[i]}${boss ? ', baas' : ''}`} onClick={() => tap(i)} style={{ cursor: 'pointer' }}><circle cx={X(i)} cy={Y(i)} r={Math.max(22, r)} fill="transparent" /><circle cx={X(i)} cy={Y(i)} r={r} fill={on ? 'var(--red)' : boss ? 'var(--ink)' : 'var(--paper)'} stroke={on || path.includes(i) ? 'var(--red)' : 'var(--ink)'} strokeWidth={path.includes(i) ? 3.5 : 2} /><text x={X(i)} y={Y(i) + 5} textAnchor="middle" fontSize={14.5} fontWeight={700} style={{ fill: on || boss ? 'var(--paper)' : 'var(--ink)' }}>{LET[i]}</text></g>; })}
        </svg>
      </div>
      <Say>{msg}</Say>
      <div className="readout"><span>groepen <b>{groups}</b></span><span>langste pad naar de baas <b className="r">{deep}</b></span></div>
      <div className="seg">
        <button disabled={sel === null} onClick={() => { const t = up(p, sel!); setPath(t); setSel(null); setMsg(<>{t.map((i) => LET[i]).join(' → ')}. De baas is <b>{LET[t[t.length - 1]]}</b>, na {t.length - 1} {t.length === 2 ? 'stap' : 'stappen'}.</>); }}>{sel === null ? 'Zoek de baas' : `Zoek de baas van ${LET[sel]}`}</button>
        <button disabled={sel === null} onClick={() => { const t = up(p, sel!), b = t[t.length - 1]; setP(p.map((q, i) => (t.includes(i) ? b : q))); setPath(t); setSel(null); setMsg(<>Iedereen op het pad wijst nu <b>rechtstreeks</b> naar {LET[b]}.</>); }}>Kort het pad in</button>
      </div>
      <div className="seg"><button onClick={() => { let q = fresh; for (let i = 0; i < 7; i++) q = join(q, i, i + 1).q; setP(q); setPath([]); setSel(null); setMsg('A met B, dan B met C, dan C met D, enzovoort.'); }}>Voeg op een rij samen</button><button onClick={() => { setP(fresh); setPath([]); setSel(null); setMsg('Tik op twee letters om hun groepen samen te voegen.'); }}>Opnieuw</button></div>
      <Seg options={[{ v: 0, label: 'eerste onder tweede' }, { v: 1, label: 'kleine onder grote' }]} value={size} onChange={(v) => { setSize(v); setP(fresh); setPath([]); setSel(null); }} />
    </Frame>
  );
}
