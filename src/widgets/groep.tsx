import { useRef, useState } from 'react';
import { Frame, Seg, Slider, reduceMotion, scale, useDrag, useInterval, useWidth } from './kit';

// Figuren voor de cursus Groepen en symmetrie.

type P2 = [number, number];
const sup = (k: number) => (k === 1 ? '' : String(k).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]));
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const mod = (a: number, n: number) => ((a % n) + n) % n;

// ---------- symmetrieën van het vierkant ----------

/** Een symmetrie van een regelmatige n-hoek: eerst k slagen draaien, dan eventueel spiegelen. */
type Sym = { k: number; s: boolean };
/** Eerst a, dan b. Spiegelen keert de draairichting om: s·r = r⁻¹·s. */
const then = (a: Sym, b: Sym, n: number): Sym => ({ k: mod(a.k + (a.s ? -b.k : b.k), n), s: a.s !== b.s });
const symName = ({ k, s }: Sym) => (k === 0 ? (s ? 's' : 'e') : `r${sup(k)}${s ? 's' : ''}`);

/** Draai en spiegel een vierkant met gekleurde hoeken. */
export function SquareSym() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [log, setLog] = useState<('r' | 's')[]>([]);
  const S = Math.min(w, 260), h = S * 0.29, c = S / 2;
  const at = log.reduce<Sym>((o, m) => then(o, m === 'r' ? { k: 1, s: false } : { k: 0, s: true }, 4), { k: 0, s: false });
  const turns = log.reduce((o, m) => (m === 'r' ? { t: o.t + 1, f: o.f } : { t: -o.t, f: !o.f }), { t: 0, f: false });
  const col = ['var(--red)', 'var(--blue)', 'var(--ok)', 'var(--warn)'], pts: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  return (
    <Frame caption="r draait het vierkant een kwartslag met de klok mee. s klapt het om, links wordt rechts. Lees een reeks van links naar rechts: eerst de eerste letter.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={S} role="img" aria-label={`Vierkant na ${log.join(' ') || 'niets'}`}>
          <rect x={c - h - 7} y={c - h - 7} width={2 * h + 14} height={2 * h + 14} rx={6} fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="5 5" />
          {pts.map(([x, y], i) => <text key={i} x={c + x * (h + 24)} y={c + y * (h + 24) + 5} textAnchor="middle" fontSize={14}>{i + 1}</text>)}
          <g transform={`translate(${c} ${c})`}>
            <g style={{ transform: `scaleX(${turns.f ? -1 : 1}) rotate(${(turns.f ? -1 : 1) * turns.t * 90}deg)`, transition: reduceMotion() ? undefined : 'transform .45s ease' }}>
              <rect x={-h} y={-h} width={2 * h} height={2 * h} rx={4} fill="color-mix(in srgb, var(--blue) 16%, var(--paper))" stroke="var(--ink)" strokeWidth={2.5} />
              {pts.map(([x, y], i) => <g key={i}><circle cx={x * (h - 20)} cy={y * (h - 20)} r={15} fill={col[i]} /><text x={x * (h - 20)} y={y * (h - 20) + 6} textAnchor="middle" fontSize={16} style={{ fill: 'var(--paper)', fontWeight: 800 }}>{'ABCD'[i]}</text></g>)}
              <path d={`M0 ${-h * 0.35}L0 ${h * 0.35}M0 ${-h * 0.35}L${h * 0.28} ${-h * 0.35}M0 0L${h * 0.2} 0`} stroke="var(--ink)" strokeWidth={5} strokeLinecap="round" fill="none" />
            </g>
          </g>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>gedaan: <b>{log.length ? log.slice(-10).join(' ') : 'niets'}</b></span><span>dat is hetzelfde als <b className="r">{symName(at)}</b></span></div>
      <div className="seg"><button onClick={() => setLog((l) => [...l, 'r'])}>r: kwartslag</button><button onClick={() => setLog((l) => [...l, 's'])}>s: omklappen</button><button onClick={() => setLog([])}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- groepstabel ----------

type Grp = { label: string; n: number; name: (i: number) => string; op: (a: number, b: number) => number; hue: (i: number) => string };
const cyc = (n: number, label: string): Grp => ({ label, n, name: (i) => String(i), op: (a, b) => (a + b) % n, hue: (i) => `color-mix(in srgb, var(--blue) ${Math.round(8 + (62 * i) / (n - 1))}%, var(--paper))` });
const dih = (n: number, label: string): Grp => {
  const of = (i: number): Sym => ({ k: i % n, s: i >= n }), to = (x: Sym) => x.k + (x.s ? n : 0);
  return { label, n: 2 * n, name: (i) => symName(of(i)), op: (a, b) => to(then(of(a), of(b), n)), hue: (i) => `color-mix(in srgb, var(${i < n ? '--blue' : '--red'}) ${12 + (i % n) * 16}%, var(--paper))` };
};
const GROUPS: Record<string, Grp> = {
  vierkant: dih(4, 'Vierkant'), driehoek: dih(3, 'Driehoek'), klok6: cyc(6, 'Klok van 6'), klok4: cyc(4, 'Klok van 4'),
  klein: { label: 'Twee schakelaars', n: 4, name: (i) => ['00', '01', '10', '11'][i], op: (a, b) => a ^ b, hue: (i) => `color-mix(in srgb, var(--ok) ${8 + i * 18}%, var(--paper))` },
};

/** De tabel van een kleine groep, met één uitgelichte combinatie. */
export function CayleyTable({ g0 = 'vierkant' }: { g0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState(g0 in GROUPS ? g0 : 'vierkant');
  const [a, setA] = useState(1);
  const [b, setB] = useState(GROUPS[key].n - 1);
  const G = GROUPS[key], n = G.n, S = Math.min(w, 330), q = S / (n + 1), c = G.op(a, b), d = G.op(b, a), fs = Math.min(17, q * 0.42);
  return (
    <Frame caption="Links staat wat je eerst doet, boven wat je daarna doet. In het vakje staat het resultaat.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={S} role="img" aria-label={`Tabel van ${G.label}`}>
          {Array.from({ length: n }, (_, i) => <g key={i}><text x={(i + 1.5) * q} y={q * 0.66} textAnchor="middle" fontSize={fs} style={{ fill: i === b ? 'var(--red)' : 'var(--ink)', fontWeight: 700 }}>{G.name(i)}</text><text x={q * 0.5} y={(i + 1.5) * q + fs * 0.35} textAnchor="middle" fontSize={fs} style={{ fill: i === a ? 'var(--red)' : 'var(--ink)', fontWeight: 700 }}>{G.name(i)}</text></g>)}
          {Array.from({ length: n * n }, (_, k) => { const i = Math.floor(k / n), j = k % n, v = G.op(i, j); return <g key={k}><rect x={(j + 1) * q + 1} y={(i + 1) * q + 1} width={q - 2} height={q - 2} rx={3} fill={G.hue(v)} /><text x={(j + 1.5) * q} y={(i + 1.5) * q + fs * 0.35} textAnchor="middle" fontSize={fs} style={{ fill: 'var(--ink)' }}>{G.name(v)}</text></g>; })}
          <rect x={(b + 1) * q} y={(a + 1) * q} width={q} height={q} rx={4} fill="none" stroke="var(--red)" strokeWidth={3} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>eerst {G.name(a)}, dan {G.name(b)}: <b className="r">{G.name(c)}</b></span><span>andersom: <b>{G.name(d)}</b></span><span>{c === d ? 'volgorde maakt hier niet uit' : <b className="bl">volgorde maakt uit</b>}</span></div>
      <div className="controls"><Slider id="tab-a" label="eerst" value={a} min={0} max={n - 1} step={1} onChange={setA} show={G.name(a)} /><Slider id="tab-b" label="dan" value={b} min={0} max={n - 1} step={1} onChange={setB} show={G.name(b)} /></div>
      <Seg options={Object.entries(GROUPS).map(([v, o]) => ({ v, label: o.label }))} value={key} onChange={(v) => { setKey(v); setA(1); setB(GROUPS[v].n - 1); }} />
    </Frame>
  );
}

// ---------- permutaties ----------

const cyclesOf = (p: number[]) => { const seen = new Set<number>(), out: number[][] = []; p.forEach((_, i) => { if (seen.has(i)) return; const c: number[] = []; let j = i; while (!seen.has(j)) { seen.add(j); c.push(j); j = p[j]; } out.push(c); }); return out; };
const PAL = ['var(--red)', 'var(--blue)', 'var(--ok)', 'var(--warn)', 'var(--ink-2)', 'var(--ink)'];

/** Zes dingen husselen: pijlen, cykels, orde en pariteit. */
export function Permutation() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [p, setP] = useState([2, 3, 4, 1, 0, 5]);
  const [pick, setPick] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);
  const n = 6, W = Math.min(w, 360), H = 210, x = (i: number) => (W * (i + 0.5)) / n, cs = cyclesOf(p), order = cs.reduce((l, c) => (l * c.length) / gcd(l, c.length), 1), even = (n - cs.length) % 2 === 0;
  const color = (i: number) => { const big = cs.filter((c) => c.length > 1), k = big.findIndex((c) => c.includes(i)); return k < 0 ? 'var(--ink-3)' : PAL[k]; };
  const tap = (i: number) => { if (pick === null) setPick(i); else { if (pick !== i) { setP((o) => { const q = o.slice(); [q[i], q[pick]] = [q[pick], q[i]]; return q; }); setSwaps((s) => s + 1); } setPick(null); } };
  const text = cs.filter((c) => c.length > 1).map((c) => `(${c.map((i) => i + 1).join(' ')})`).join('') || 'alles blijft staan';
  return (
    <Frame caption="Elke pijl zegt naar welke plek een ding gaat. Tik bovenaan op twee nummers: hun pijlen verwisselen van bestemming.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="group" aria-label={`Permutatie ${text}`}>
          {p.map((q, i) => { const y0 = 46, y1 = H - 48; return <g key={i}><path d={`M${x(i)} ${y0}C${x(i)} ${y0 + 50} ${x(q)} ${y1 - 50} ${x(q)} ${y1 - 4}`} fill="none" stroke={color(i)} strokeWidth={3.5} /><path d={`M${x(q) - 6} ${y1 - 9}L${x(q)} ${y1}L${x(q) + 6} ${y1 - 9}`} fill="none" stroke={color(i)} strokeWidth={3.5} /></g>; })}
          {p.map((_, i) => <g key={i}><circle cx={x(i)} cy={H - 24} r={19} fill="var(--paper)" stroke="var(--ink-3)" strokeWidth={2} /><text x={x(i)} y={H - 18} textAnchor="middle" fontSize={16}>{i + 1}</text>
            <g role="button" tabIndex={0} aria-pressed={pick === i} aria-label={`Nummer ${i + 1}`} style={{ cursor: 'pointer' }} onClick={() => tap(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } }}><rect x={x(i) - W / n / 2} y={0} width={W / n} height={50} fill="transparent" /><circle cx={x(i)} cy={24} r={21} fill={pick === i ? 'var(--red)' : 'var(--paper)'} stroke={color(i)} strokeWidth={3} /><text x={x(i)} y={30} textAnchor="middle" fontSize={17} style={{ fill: pick === i ? 'var(--paper)' : 'var(--ink)', fontWeight: 700 }}>{i + 1}</text></g></g>)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>cykels <b className="bl">{text}</b></span><span>terug bij het begin na <b className="r">{order}</b> keer</span><span>soort <b>{even ? 'even' : 'oneven'}</b></span><span>jouw wissels <b>{swaps}</b></span></div>
      <div className="seg"><button onClick={() => { setP([0, 1, 2, 3, 4, 5]); setSwaps(0); setPick(null); }}>Alles terug</button><button onClick={() => { setP([1, 2, 0, 4, 3, 5]); setSwaps(0); setPick(null); }}>(1 2 3)(4 5)</button><button onClick={() => { setP([1, 2, 3, 4, 5, 0]); setSwaps(0); setPick(null); }}>(1 2 3 4 5 6)</button></div>
    </Frame>
  );
}

// ---------- schuifpuzzel ----------

const SOLVED = [...Array.from({ length: 15 }, (_, i) => i + 1), 0];
const LOYD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0];
const neighbours = (i: number) => [i % 4 > 0 ? i - 1 : -1, i % 4 < 3 ? i + 1 : -1, i - 4, i + 4].filter((j) => j >= 0 && j < 16);
const evenBoard = (b: number[]) => { let inv = 0; for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) if ((b[i] || 16) > (b[j] || 16)) inv++; return inv % 2 === 0; };

/** De 15-puzzel: elke zet is een wissel met het lege vak, en dat vak verspringt van kleur. */
export function Fifteen({ start0 = 'wissel' }: { start0?: 'wissel' | 'goed' }) {
  const [b, setB] = useState(start0 === 'wissel' ? LOYD : SOLVED);
  const [moves, setMoves] = useState(0);
  const hole = b.indexOf(0), dark = (Math.floor(hole / 4) + (hole % 4)) % 2 === 1, even = evenBoard(b), ok = even !== dark, done = b.every((v, i) => v === SOLVED[i]);
  const move = (o: number[], i: number) => { const h = o.indexOf(0), q = o.slice(); [q[h], q[i]] = [q[i], q[h]]; return q; };
  const shuffle = () => { let o = SOLVED; let last = -1; for (let k = 0; k < 160; k++) { const h = o.indexOf(0), c = neighbours(h).filter((j) => j !== last), i = c[Math.floor(Math.random() * c.length)]; o = move(o, i); last = h; } setB(o); setMoves(0); };
  return (
    <Frame caption="Tik op een steen naast het lege vak. De vakken zijn om en om blauw en grijs, als een schaakbord. Bij elke zet springt het lege vak naar de andere kleur.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, maxWidth: 280, margin: '0 auto', padding: 6, borderRadius: 12, background: 'var(--ink-3)' }}>
        {b.map((v, i) => { const can = neighbours(hole).includes(i), shade = (Math.floor(i / 4) + (i % 4)) % 2 === 1; return v === 0 ? <div key={i} aria-label="leeg vak" style={{ aspectRatio: '1', borderRadius: 8, background: shade ? 'var(--blue-fill)' : 'var(--paper-3)' }} /> : <button key={i} onClick={() => { if (can) { setB(move(b, i)); setMoves((m) => m + 1); } }} aria-disabled={!can} style={{ aspectRatio: '1', borderRadius: 8, border: `3px solid ${shade ? 'var(--blue)' : 'var(--line)'}`, fontSize: 20, fontWeight: 800, cursor: can ? 'pointer' : 'default', color: 'var(--ink)', background: v > 13 ? 'var(--red-fill)' : 'var(--paper)' }}>{v}</button>; })}
      </div>
      <div className="readout" aria-live="polite"><span>zetten <b>{moves}</b></span><span>husseling <b className="bl">{even ? 'even' : 'oneven'}</b></span><span>leeg vak <b>{dark ? 'blauw' : 'grijs'}</b></span><span><b className={ok ? 'bl' : 'r'}>{done ? 'opgelost' : ok ? 'oplosbaar' : 'niet oplosbaar'}</b></span></div>
      <div className="seg"><button onClick={() => { setB(LOYD); setMoves(0); }}>14 en 15 verwisseld</button><button onClick={shuffle}>Eerlijk schudden</button><button onClick={() => { setB(SOLVED); setMoves(0); }}>Opgelost</button></div>
    </Frame>
  );
}

// ---------- nevenklassen ----------

/** Een klok met n uren, verdeeld in even grote kopieën van een ondergroep. */
export function Cosets() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(12);
  const [k, setK] = useState(4);
  const [all, setAll] = useState(true);
  const kk = Math.min(k, n - 1), g = gcd(n, kk), size = n / g, S = Math.min(w, 300), c = S / 2, R = c - 26;
  const pt = (i: number): P2 => { const a = (2 * Math.PI * i) / n - Math.PI / 2; return [c + R * Math.cos(a), c + R * Math.sin(a)]; };
  const hue = (i: number) => (i === 0 ? 'var(--red)' : i < 4 ? PAL[i] : `color-mix(in srgb, var(--blue) ${95 - ((i * 13) % 70)}%, var(--ink))`);
  const H = Array.from({ length: size }, (_, i) => (i * kk) % n).sort((a, b) => a - b);
  return (
    <Frame caption="Rood is de ondergroep: begin bij 0 en doe steeds dezelfde stap. De andere kleuren zijn dezelfde figuur, een stukje doorgeschoven.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={S} role="img" aria-label={`Klok met ${n} uren in ${g} klassen`}>
          <circle cx={c} cy={c} r={R} fill="none" stroke="var(--line)" strokeWidth={2} />
          {Array.from({ length: g }, (_, j) => g - 1 - j).map((j) => (all || j === 0) && <path key={j} d={`M${Array.from({ length: size }, (_, i) => pt(j + i * g).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`} fill={hue(j)} fillOpacity={0.08} stroke={hue(j)} strokeWidth={j === 0 ? 4 : 2.5} strokeLinejoin="round" />)}
          {Array.from({ length: n }, (_, i) => { const [x, y] = pt(i), on = all || i % g === 0; return <g key={i}><circle cx={x} cy={y} r={Math.min(16, 130 / n + 5)} fill={on ? hue(i % g) : 'var(--paper-3)'} stroke="var(--paper)" strokeWidth={2} /><text x={x} y={y + 5} textAnchor="middle" fontSize={13} style={{ fill: on ? 'var(--paper)' : 'var(--ink)', fontWeight: 700 }}>{i}</text></g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>ondergroep <b className="r">{'{'}{H.length > 8 ? `${H.slice(0, 6).join(', ')}, …` : H.join(', ')}{'}'}</b></span><span><b>{n}</b> = <b className="r">{size}</b> × <b className="bl">{g}</b> {g === 1 ? 'klasse' : 'klassen'}</span></div>
      <div className="controls"><Slider id="nev-n" label="uren op de klok" value={n} min={5} max={20} step={1} onChange={setN} show={`${n}`} /><Slider id="nev-k" label="stap" value={kk} min={1} max={n - 1} step={1} onChange={setK} show={`${kk}`} /></div>
      <div className="seg"><button aria-pressed={all} onClick={() => setAll((v) => !v)}>Toon alle klassen</button></div>
    </Frame>
  );
}

// ---------- homomorfisme ----------

const MAPS = {
  vier: { label: 'rest bij 4', m: 4, f: (x: number) => x % 4 },
  drie: { label: 'rest bij 3', m: 3, f: (x: number) => x % 3 },
  vijf: { label: 'keer 5', m: 12, f: (x: number) => (5 * x) % 12 },
  kwadraat: { label: 'kwadraat', m: 12, f: (x: number) => (x * x) % 12 },
};
type MapKey = keyof typeof MAPS;

/** Twee routes: eerst optellen en dan vertalen, of eerst vertalen en dan optellen. */
export function Homomorphism({ m0 = 'vier' }: { m0?: MapKey }) {
  const [a, setA] = useState(7);
  const [b, setB] = useState(9);
  const [key, setKey] = useState<MapKey>(m0);
  const { m, f, label } = MAPS[key], s = (a + b) % 12, one = f(s), two = (f(a) + f(b)) % m, ok = one === two;
  let always = true; for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) if (f((i + j) % 12) !== (f(i) + f(j)) % m) always = false;
  const kern = Array.from({ length: 12 }, (_, i) => i).filter((i) => f(i) === 0);
  const box = (v: string, col: string, strong = false) => <div style={{ display: 'grid', placeItems: 'center', minHeight: 50, padding: '4px 8px', borderRadius: 10, border: `2px solid ${col}`, background: strong ? `color-mix(in srgb, ${col} 22%, var(--paper))` : 'var(--paper)', fontWeight: 800, fontSize: 19 }}>{v}</div>;
  const arrow = (t: string, d: string) => <div style={{ display: 'grid', placeItems: 'center', fontSize: 13, color: 'var(--ink-2)', textAlign: 'center' }}><span style={{ fontSize: 18, color: 'var(--ink)' }}>{d}</span>{t}</div>;
  return (
    <Frame caption={`Linksboven beginnen. Boven langs: eerst optellen op de klok van 12, dan vertalen. Onder langs: eerst vertalen, dan optellen op de klok van ${m}.`}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.8fr 1fr', gap: 8, maxWidth: 330, margin: '0 auto' }}>
        {box(`${a} en ${b}`, 'var(--ink-3)')}{arrow('optellen', '→')}{box(`${s}`, 'var(--blue)')}
        {arrow(label, '↓')}<div style={{ display: 'grid', placeItems: 'center', fontSize: 26, fontWeight: 800, color: ok ? 'var(--ok)' : 'var(--red)' }}>{ok ? '=' : '≠'}</div>{arrow(label, '↓')}
        {box(`${f(a)} en ${f(b)}`, 'var(--ink-3)')}{arrow('optellen', '→')}<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>{box(`${two}`, 'var(--red)', true)}{box(`${one}`, 'var(--blue)', true)}</div>
      </div>
      <div className="readout" aria-live="polite"><span>onder langs <b className="r">{two}</b></span><span>boven langs <b className="bl">{one}</b></span><span>{always ? <>klopt voor alle paren, kern <b>{'{'}{kern.join(', ')}{'}'}</b></> : <b className="r">gaat bij sommige paren mis</b>}</span></div>
      <div className="controls"><Slider id="hom-a" label="eerste getal" value={a} min={0} max={11} step={1} onChange={setA} show={`${a}`} /><Slider id="hom-b" label="tweede getal" value={b} min={0} max={11} step={1} onChange={setB} show={`${b}`} /></div>
      <Seg options={(Object.keys(MAPS) as MapKey[]).map((v) => ({ v, label: MAPS[v].label }))} value={key} onChange={setKey} />
    </Frame>
  );
}

// ---------- vermenigvuldigen modulo n ----------

/** De maaltabel op een klok met n uren: waar staan enen, waar staan verraderlijke nullen? */
export function ModTable({ n0 = 6 }: { n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const S = Math.min(w, 330), q = S / n, fs = Math.min(17, q * 0.5), bad = Array.from({ length: n - 1 }, (_, i) => i + 1).filter((a) => gcd(a, n) > 1);
  return (
    <Frame caption="Rijen en kolommen lopen vanaf 1. Blauw is een 1: die twee getallen zijn elkaars omgekeerde. Rood is een 0 die er niet hoort te zijn.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={S} height={S} role="img" aria-label={`Maaltabel modulo ${n}`}>
          {Array.from({ length: n * n }, (_, k) => {
            const i = Math.floor(k / n), j = k % n, head = i === 0 || j === 0, v = head ? i + j : (i * j) % n, one = !head && v === 1, zero = !head && v === 0;
            if (i === 0 && j === 0) return <text key={k} x={q / 2} y={q / 2 + 6} textAnchor="middle" fontSize={fs}>×</text>;
            return <g key={k}>{!head && <rect x={j * q + 1} y={i * q + 1} width={q - 2} height={q - 2} rx={3} fill={one ? 'var(--blue-fill)' : zero ? 'var(--red-fill)' : 'var(--paper)'} />}<text x={(j + 0.5) * q} y={(i + 0.5) * q + fs * 0.36} textAnchor="middle" fontSize={fs} style={{ fill: one || zero ? 'var(--ink)' : head ? (bad.includes(v) ? 'var(--red)' : 'var(--ink)') : 'var(--ink-2)', fontWeight: head || one || zero ? 800 : 400 }}>{v}</text></g>;
          })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>klok van <b>{n}</b></span><span>{bad.length === 0 ? <b className="bl">delen kan altijd: een lichaam</b> : <>geen omgekeerde voor <b className="r">{bad.join(', ')}</b></>}</span></div>
      <div className="controls"><Slider id="mod-n" label="uren op de klok" value={n} min={3} max={13} step={1} onChange={setN} show={`${n}`} /></div>
    </Frame>
  );
}

// ---------- wortels die van plek wisselen ----------

type C = P2;
const cm = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cs = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const cd = (a: C, b: C): C => { const d = b[0] * b[0] + b[1] * b[1] || 1e-12; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const q4 = 5 ** 0.25;
const POLY = {
  twee: { label: 'x² = c', f: (x: C) => cm(x, x), start: [1, 0] as C, roots: [[1, 0], [-1, 0]] as C[], span: 2.1, zoom: 1.7, loops: { A: [0, 0] as C }, branch: [[0, 0]] as C[] },
  drie: { label: 'x³ − 3x = c', f: (x: C) => cs(cm(cm(x, x), x), [3 * x[0], 3 * x[1]]), start: [0, 0] as C, roots: [[-Math.sqrt(3), 0], [0, 0], [Math.sqrt(3), 0]] as C[], span: 4.6, zoom: 2.7, loops: { A: [2, 0] as C, B: [-2, 0] as C }, branch: [[2, 0], [-2, 0]] as C[] },
  vijf: { label: 'x⁵ − 5x = c', f: (x: C) => { const x2 = cm(x, x); return cs(cm(cm(x2, x2), x), [5 * x[0], 5 * x[1]]); }, start: [0, 0] as C, roots: [[0, 0], [q4, 0], [0, q4], [-q4, 0], [0, -q4]] as C[], span: 8.8, zoom: 2.2, loops: { A: [4, 0] as C, B: [0, 4] as C, C: [-4, 0] as C, D: [0, -4] as C } as Record<string, C>, branch: [[4, 0], [0, 4], [-4, 0], [0, -4]] as C[] },
};
type PolyKey = keyof typeof POLY;
/** Volg de wortels als c een klein stukje opschuift (Durand-Kerner vanaf de vorige plek). */
function follow(key: PolyKey, roots: C[], c: C): C[] {
  const { f } = POLY[key]; let r = roots;
  for (let it = 0; it < 7; it++) r = r.map((x, i) => { let den: C = [1, 0]; r.forEach((y, j) => { if (j !== i) den = cm(den, cs(x, y)); }); return cs(x, cd(cs(f(x), c), den)); });
  return r;
}
type Loop = { c: C; roots: C[]; trail: C[][]; todo: { z: C; dir: 1 | -1 }[]; t: number };
const fresh = (key: PolyKey): Loop => ({ c: POLY[key].start, roots: POLY[key].roots, trail: POLY[key].roots.map((r) => [r]), todo: [], t: 0 });

/** Laat c een rondje lopen en kijk hoe de oplossingen van plek wisselen. */
export function RootLoops({ p0 = 'twee' }: { p0?: PolyKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [key, setKey] = useState<PolyKey>(p0);
  const [s, setS] = useState<Loop>(() => fresh(p0));
  const P = POLY[key], W = Math.min(w, 360), Q = (W - 10) / 2, lx = scale([-P.span, P.span], [4, Q - 4]), ly = scale([-P.span, P.span], [Q - 4, 4]), rx = scale([-P.zoom, P.zoom], [Q + 14, W - 4]), ry = scale([-P.zoom, P.zoom], [Q - 4, 4]);
  const to = (o: Loop, c: C): Loop => { const n = Math.max(1, Math.ceil(Math.hypot(c[0] - o.c[0], c[1] - o.c[1]) / (P.span * 0.012))); let r = o.roots; for (let i = 1; i <= n; i++) r = follow(key, r, [o.c[0] + ((c[0] - o.c[0]) * i) / n, o.c[1] + ((c[1] - o.c[1]) * i) / n]); return { ...o, c, roots: r, trail: o.trail.map((t, i) => [...t.slice(-500), r[i]]) }; };
  const drag = useDrag(svg, (x, y) => setS((o) => (o.todo.length ? o : to(o, [Math.min(P.span, Math.max(-P.span, lx.inv(x))), Math.min(P.span, Math.max(-P.span, ly.inv(y)))]))));
  const step = (o: Loop): Loop => { if (!o.todo.length) return o; const { z, dir } = o.todo[0], t = o.t + 1 / 60, v = cs(P.start, z), a = 2 * Math.PI * Math.min(1, t) * dir, c: C = [z[0] + v[0] * Math.cos(a) - v[1] * Math.sin(a), z[1] + v[0] * Math.sin(a) + v[1] * Math.cos(a)], n = to(o, t >= 1 - 1e-9 ? P.start : c); return t >= 1 - 1e-9 ? { ...n, todo: o.todo.slice(1), t: 0 } : { ...n, t }; };
  useInterval(() => setS(step), s.todo.length ? 40 : null);
  const go = (list: { z: C; dir: 1 | -1 }[]) => setS((o) => { let n: Loop = { ...to(o, P.start), todo: list, t: 0 }; n.trail = n.roots.map((r) => [r]); if (reduceMotion()) while (n.todo.length) n = step(n); return n; });
  const loops = P.loops as Record<string, C>, names = Object.keys(loops), home = Math.hypot(s.c[0] - P.start[0], s.c[1] - P.start[1]) < 1e-6;
  const moved = s.roots.filter((r, i) => Math.hypot(r[0] - P.roots[i][0], r[1] - P.roots[i][1]) > 0.05).length, busy = s.todo.length > 0;
  return (
    <Frame caption="Links loopt c door het vlak, rechts lopen de oplossingen mee. De kruisjes zijn plekken waar twee oplossingen samenvallen. De holle ringen zijn de beginplekken.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={Q} role="img" aria-label={`Oplossingen van ${P.label}`}>
          <rect x={0} y={0} width={Q} height={Q} rx={8} fill="var(--paper-2)" /><rect x={Q + 10} y={0} width={Q} height={Q} rx={8} fill="var(--paper-2)" />
          <path d={`M4 ${ly(0)}H${Q - 4}M${lx(0)} 4V${Q - 4}M${Q + 14} ${ry(0)}H${W - 4}M${rx(0)} 4V${Q - 4}`} stroke="var(--line)" strokeWidth={1.5} />
          <text x={10} y={18} fontSize={13}>c</text><text x={Q + 20} y={18} fontSize={13}>x</text>
          {names.map((n) => { const z = loops[n], r = Math.abs(lx(Math.hypot(...cs(P.start, z))) - lx(0)); return <g key={n}><circle cx={lx(z[0])} cy={ly(z[1])} r={r} fill="none" stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="4 4" />{names.length > 1 && <text x={lx(z[0] * 1.55)} y={ly(z[1] * 1.55) + 5} textAnchor="middle" fontSize={13} style={{ fontWeight: 800 }}>{n}</text>}</g>; })}
          {P.branch.map((b, i) => <path key={i} d={`M${lx(b[0]) - 4} ${ly(b[1]) - 4}l8 8m0 -8l-8 8`} stroke="var(--red)" strokeWidth={2.5} />)}
          {s.trail.map((t, i) => <path key={i} d={t.map((q, k) => `${k ? 'L' : 'M'}${rx(q[0]).toFixed(1)} ${ry(q[1]).toFixed(1)}`).join('')} fill="none" stroke={PAL[i]} strokeWidth={2} strokeOpacity={0.6} />)}
          {P.roots.map((r, i) => <circle key={i} cx={rx(r[0])} cy={ry(r[1])} r={11} fill="none" stroke={PAL[i]} strokeWidth={2.5} />)}
          {s.roots.map((r, i) => <circle key={i} cx={rx(r[0])} cy={ry(r[1])} r={6.5} fill={PAL[i]} />)}
          <circle cx={lx(s.c[0])} cy={ly(s.c[1])} r={8} className="handle r" /><circle cx={lx(s.c[0])} cy={ly(s.c[1])} r={24} className="hit" {...drag('c')} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span><b>{P.label}</b></span><span>{busy ? 'c is onderweg' : !home ? 'c is niet terug op zijn begin' : moved === 0 ? <b className="bl">alles staat op zijn eigen plek</b> : <><b className="r">{moved}</b> oplossingen staan op een andere plek</>}</span></div>
      <div className="seg">{names.map((n) => <button key={n} disabled={busy} onClick={() => go([{ z: loops[n], dir: 1 }])}>{names.length > 1 ? `Rondje ${n}` : 'Eén rondje om 0'}</button>)}{names.length > 1 && <button disabled={busy} onClick={() => go([{ z: loops.A, dir: 1 }, { z: loops.B, dir: 1 }, { z: loops.A, dir: -1 }, { z: loops.B, dir: -1 }])}>A, B, A terug, B terug</button>}<button onClick={() => setS(fresh(key))}>Opnieuw</button></div>
      <Seg options={(Object.keys(POLY) as PolyKey[]).map((v) => ({ v, label: POLY[v].label }))} value={key} onChange={(v) => { setKey(v); setS(fresh(v)); }} />
    </Frame>
  );
}
