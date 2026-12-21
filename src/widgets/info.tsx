import { useMemo, useState } from 'react';
import { Axes, Frame, Seg, Slider, fnPath, scale, useWidth } from './kit';

// Figuren voor de cursus Informatie, compressie en foutcorrectie.

const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',');
const lg = Math.log2;
const h2 = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * lg(p) - (1 - p) * lg(1 - p));
const rng = (seed: number) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------- raden met ja en nee ----------

/** Kies een getal; elke ja-neevraag halveert wat overblijft, en de antwoorden vormen samen een code. */
export function Guess({ n0 = 16 }: { n0?: number }) {
  const [n, setN] = useState(n0);
  const [secret, setSecret] = useState(11);
  const [bits, setBits] = useState('');
  const range = (code: string): [number, number] => { let a = 0, b = n; for (const c of code) { const m = (a + b) / 2; if (c === '1') a = m; else b = m; } return [a, b]; };
  const [lo, hi] = range(bits);
  const mid = (lo + hi) / 2, done = hi - lo === 1, total = lg(n);
  const ask = () => setBits((c) => { const [a, b] = range(c); return b - a === 1 ? c : c + (secret >= (a + b) / 2 ? '1' : '0'); });
  const pick = (i: number) => { setSecret(i); setBits(''); };
  return (
    <Frame caption="Tik op een geheim getal. Elke vraag is: zit het in de rode helft? Bij ja schrijf je een 1 op, bij nee een 0.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: 4, padding: 4 }}>
        {Array.from({ length: n }, (_, i) => {
          const inn = i >= lo && i < hi, red = inn && !done && i >= mid;
          return (
            <button key={i} onClick={() => pick(i)} aria-pressed={i === secret} aria-label={`Getal ${i}`} style={{ minHeight: 44, borderRadius: 8, border: 'none', fontFamily: 'var(--mono)', cursor: 'pointer', opacity: inn ? 1 : 0.3, color: done && inn ? '#fff' : 'var(--ink)', background: done && inn ? 'var(--red)' : red ? 'var(--red-fill)' : 'var(--paper)', boxShadow: i === secret ? 'inset 0 0 0 2px var(--ink)' : 'inset 0 0 0 1px var(--line)' }}>{i}</button>
          );
        })}
      </div>
      <div className="readout" aria-live="polite">
        <span>nog over: <b>{hi - lo}</b></span>
        <span>vragen: <b>{bits.length}</b> van {total}</span>
        <span>code: <b className="r">{bits || '–'}</b></span>
      </div>
      <div className="seg">
        <button disabled={done} onClick={ask}>{done ? 'Gevonden' : 'Stel een vraag'}</button>
        <button onClick={() => setBits('')}>Opnieuw</button>
      </div>
      <Seg options={[8, 16, 32, 64].map((v) => ({ v, label: `${v} getallen` }))} value={n} onChange={(v) => { setN(v); setBits(''); setSecret((s) => Math.min(s, v - 1)); }} />
    </Frame>
  );
}

// ---------- entropie ----------

const WEER = ['zon', 'wolken', 'regen', 'sneeuw'];

/** Entropie van een munt (kromme) of van vier soorten weer (staven met verrassing in bits). */
export function Entropy({ mode0 = 'munt' }: { mode0?: 'munt' | 'weer' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [p, setP] = useState(0.5);
  const [g, setG] = useState([4, 2, 1, 1]);
  const W = Math.min(w, 420), H = Math.round(Math.min(w * 0.66, 250));
  const sx = scale([0, 1], [36, W - 12]), sy = scale([0, 1.1], [H - 26, 10]);
  const modes = <Seg options={[{ v: 'munt', label: 'Munt' }, { v: 'weer', label: 'Weerbericht' }]} value={mode} onChange={setMode} />;
  if (mode === 'munt') return (
    <Frame caption="Een munt met kans p op kop. De hoogte is de entropie: het gemiddelde aantal bits informatie per worp.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Entropie van een munt">
          <Axes sx={sx} sy={sy} xStep={0.25} yStep={0.5} />
          <path d={fnPath(h2, sx, sy, 300)} fill="none" stroke="var(--blue)" strokeWidth={3} />
          <line x1={sx(p)} x2={sx(p)} y1={sy(0)} y2={sy(h2(p))} stroke="var(--red)" strokeDasharray="4 4" />
          <circle cx={sx(p)} cy={sy(h2(p))} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
        </svg>
      </div>
      <div className="readout"><span>kop verrast <b>{p > 0 ? nl(Math.abs(lg(p))) : '∞'}</b> bit</span><span>munt verrast <b>{p < 1 ? nl(Math.abs(lg(1 - p))) : '∞'}</b> bit</span><span>entropie <b className="r">{nl(h2(p))}</b> bit</span></div>
      <div className="controls"><Slider id="ent-p" label="kans op kop" value={p} min={0} max={1} step={0.01} onChange={setP} show={nl(p)} /></div>
      {modes}
    </Frame>
  );
  const tot = g.reduce((a, b) => a + b, 0);
  const ps = g.map((v) => v / tot);
  const ent = ps.reduce((s, q) => s + (q > 0 ? -q * lg(q) : 0), 0);
  return (
    <Frame caption="Vier soorten weer. Schuif om iets vaker te laten voorkomen. De balk is de kans, het getal erachter de verrassing in bits.">
      <div style={{ display: 'grid', gap: 6, padding: 6 }}>
        {WEER.map((t, i) => (
          <div key={t} style={{ display: 'grid', gridTemplateColumns: '58px 1fr 92px', gap: 8, alignItems: 'center', fontSize: 14 }}>
            <span>{t}</span>
            <span style={{ height: 16, borderRadius: 4, background: 'var(--paper-3)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${ps[i] * 100}%`, background: 'var(--blue)' }} /></span>
            <span style={{ fontFamily: 'var(--mono)', textAlign: 'right' }}>{ps[i] > 0 ? `${nl(Math.abs(lg(ps[i])))} bit` : '–'}</span>
          </div>
        ))}
      </div>
      <div className="readout"><span>entropie <b className="r">{nl(ent)}</b> bit per dag</span><span>hoogstens <b>2</b> bit</span></div>
      <div className="controls">
        {WEER.map((t, i) => <Slider key={t} id={`ent-${t}`} label={t} value={g[i]} min={0} max={16} step={1} onChange={(v) => setG((o) => { const q = o.map((x, k) => (k === i ? v : x)); return q.some((x) => x > 0) ? q : o; })} show={nl(ps[i], 3)} />)}
      </div>
      {modes}
    </Frame>
  );
}

// ---------- Huffman ----------

type HNode = { id: number; n: number; s?: string; a?: HNode; b?: HNode };
const show = (s: string) => (s === ' ' ? '␣' : s);
function huffSteps(text: string): HNode[][] {
  const count = new Map<string, number>();
  for (const c of text) count.set(c, (count.get(c) ?? 0) + 1);
  let nodes: HNode[] = [...count].sort((p, q) => q[1] - p[1] || p[0].localeCompare(q[0])).map(([s, n], id) => ({ id, n, s }));
  const steps = [nodes];
  let id = 100;
  while (nodes.length > 1) {
    const order = [...nodes].sort((p, q) => p.n - q.n || p.id - q.id);
    const [y, x] = order;
    nodes = [...nodes.filter((k) => k !== x && k !== y), { id: id++, n: x.n + y.n, a: x, b: y }];
    steps.push(nodes);
  }
  return steps;
}
function codesOf(t: HNode, pre = '', out: Record<string, string> = {}): Record<string, string> {
  if (t.s !== undefined) out[t.s] = pre || '0';
  else { codesOf(t.a!, pre + '0', out); codesOf(t.b!, pre + '1', out); }
  return out;
}
const height = (t: HNode): number => (t.s !== undefined ? 0 : 1 + Math.max(height(t.a!), height(t.b!)));
const cleanText = (t: string) => { const seen = new Set<string>(); let o = ''; for (const c of t.toUpperCase().slice(0, 28)) { if (!seen.has(c) && seen.size >= 8) continue; seen.add(c); o += c; } return o; };

/** Bouw een Huffmanboom: voeg steeds de twee zeldzaamste samen. */
export function Huffman({ text0 = 'BANAAN' }: { text0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [text, setText] = useState(text0);
  const [k, setK] = useState(0);
  const steps = useMemo(() => huffSteps(text || 'A'), [text]);
  const last = steps.length - 1, kk = Math.min(k, last), done = kk === last;
  const root = steps[last][0];
  const leaves: string[] = [];
  const walk = (t: HNode) => { if (t.s !== undefined) leaves.push(t.s); else { walk(t.a!); walk(t.b!); } };
  walk(root);
  const W = Math.min(w, 420), maxH = Math.max(1, height(root)), row = Math.min(52, 230 / maxH), H = row * maxH + 74;
  const lx = (s: string) => ((leaves.indexOf(s) + 0.5) / leaves.length) * W;
  const pos = (t: HNode): [number, number] => (t.s !== undefined ? [lx(t.s), H - 46] : [(pos(t.a!)[0] + pos(t.b!)[0]) / 2, H - 46 - row * height(t)]);
  const fresh = kk > 0 ? steps[kk][steps[kk].length - 1].id : -1;
  const draw = (t: HNode): React.ReactNode => {
    const [x, y] = pos(t), hot = t.id === fresh;
    return (
      <g key={t.id}>
        {t.s === undefined && [t.a!, t.b!].map((c, i) => { const [cx, cy] = pos(c); return <g key={i}><line x1={x} y1={y} x2={cx} y2={cy} stroke={hot ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={2} /><text x={x + (cx - x) * 0.55 + (i ? 9 : -9)} y={y + (cy - y) * 0.55} textAnchor="middle" fontSize={13} fill="var(--ink-2)" fontFamily="var(--mono)">{i}</text></g>; })}
        {t.a && draw(t.a)}{t.b && draw(t.b)}
        <circle cx={x} cy={y} r={14} fill={t.s !== undefined ? 'var(--blue)' : hot ? 'var(--red)' : 'var(--paper-3)'} stroke="var(--paper)" strokeWidth={2} />
        <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={t.s !== undefined || hot ? '#fff' : 'var(--ink)'} fontFamily="var(--mono)">{t.n}</text>
        {t.s !== undefined && <text x={x} y={y + 34} textAnchor="middle" fontSize={16} fontWeight={700} fill="var(--ink)">{show(t.s)}</text>}
      </g>
    );
  };
  const codes = codesOf(root);
  const bits = Array.from(text).reduce((s, c) => s + (codes[c]?.length ?? 0), 0);
  const fixed = Math.max(1, Math.ceil(lg(leaves.length || 1))) * text.length;
  return (
    <Frame caption="Onderaan staan de letters met hoe vaak ze voorkomen. Elke stap voegt de twee kleinste getallen samen. Links is 0, rechts is 1.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Huffmanboom van ${text}`}>{steps[kk].map(draw)}</svg>
      </div>
      <div className="readout" aria-live="polite">
        {done ? <><span>{leaves.map((c) => <span key={c} style={{ marginRight: 10, whiteSpace: 'nowrap' }}>{show(c)} <b className="bl">{codes[c]}</b></span>)}</span>
          <span>Huffman <b className="r">{bits}</b> bits · vaste lengte <b>{fixed}</b> · als tekst <b>{8 * text.length}</b></span></>
          : <span>nog <b>{steps[kk].length}</b> losse stukken</span>}
      </div>
      <div className="field" style={{ margin: '6px 4px 0' }}>
        <label htmlFor="huff-in">Tekst (hoogstens 8 verschillende tekens)</label>
        <input id="huff-in" className="input" value={text} onChange={(e) => { setText(cleanText(e.target.value)); setK(0); }} autoComplete="off" spellCheck={false} />
      </div>
      <div className="seg">
        <button disabled={done} onClick={() => setK(kk + 1)}>Voeg samen</button>
        <button disabled={done} onClick={() => setK(last)}>Hele boom</button>
        <button onClick={() => setK(0)}>Opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- compressie met verlies ----------

const N8 = 8;
const COS = Array.from({ length: N8 }, (_, u) => Array.from({ length: N8 }, (_, x) => (u === 0 ? Math.sqrt(1 / 8) : 0.5) * Math.cos(((2 * x + 1) * u * Math.PI) / 16)));
const dct = (a: number[][]) => COS.map((cu) => COS.map((cv) => { let s = 0; for (let y = 0; y < N8; y++) for (let x = 0; x < N8; x++) s += a[y][x] * cu[y] * cv[x]; return s; }));
const idct = (c: number[][]) => Array.from({ length: N8 }, (_, y) => Array.from({ length: N8 }, (_, x) => { let s = 0; for (let u = 0; u < N8; u++) for (let v = 0; v < N8; v++) s += c[u][v] * COS[u][y] * COS[v][x]; return s; }));
const ZIG: [number, number][] = Array.from({ length: 64 }, (_, i) => [Math.floor(i / 8), i % 8] as [number, number]).sort((p, q) => { const a = p[0] + p[1], b = q[0] + q[1]; return a - b || (a % 2 ? p[0] - q[0] : q[0] - p[0]); });
const FACE = ['00000000', '01100110', '01100110', '00000000', '01000010', '01100110', '00111100', '00000000'];
const noise = rng(5);
const BLOCKS: Record<string, { label: string; a: number[][] }> = {
  lucht: { label: 'Lucht', a: Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => 90 + 14 * y + 5 * x)) },
  rand: { label: 'Rand', a: Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => (x + y * 0.5 < 5 ? 215 : 45))) },
  gezicht: { label: 'Gezicht', a: FACE.map((r) => Array.from(r, (c) => (c === '1' ? 30 : 225))) },
  ruis: { label: 'Ruis', a: Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => Math.round(noise() * 255))) },
};

/** Een blokje van 8 bij 8 beeldpunten als som van golven, waarvan je er maar een paar bewaart. */
export function Lossy({ block0 = 'lucht' }: { block0?: string }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [b, setB] = useState(block0 in BLOCKS ? block0 : 'lucht');
  const [keep, setKeep] = useState(6);
  const src = BLOCKS[b].a;
  const c = useMemo(() => dct(src.map((r) => r.map((v) => v - 128))), [src]);
  const kept = new Set(ZIG.slice(0, keep).map(([u, v]) => u * 8 + v));
  const out = idct(c.map((r, u) => r.map((v, k) => (kept.has(u * 8 + k) ? v : 0)))).map((r) => r.map((v) => Math.min(255, Math.max(0, v + 128))));
  const err = Math.sqrt(src.reduce((s, r, y) => s + r.reduce((t, v, x) => t + (v - out[y][x]) ** 2, 0), 0) / 64);
  const W = Math.min(w, 420), g = 10, S = (W - 2 * g) / 3, q = S / 8;
  const grey = (v: number) => { const t = Math.round(v); return `rgb(${t},${t},${t})`; };
  const grid = (ox: number, cell: (y: number, x: number) => React.ReactNode, label: string) => <g transform={`translate(${ox} 0)`}>{Array.from({ length: 64 }, (_, i) => cell(Math.floor(i / 8), i % 8))}<text x={S / 2} y={S + 18} textAnchor="middle" fontSize={12.5} fill="var(--ink-2)">{label}</text></g>;
  return (
    <Frame caption="Links een blokje van een foto, 8 bij 8 beeldpunten. In het midden hoe sterk elke golf meedoet: linksboven de trage golven, rechtsonder de snelle. Rechts het beeld met alleen de omlijnde golven.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={S + 26} role="img" aria-label="Origineel, golven en herstelde versie">
          {grid(0, (y, x) => <rect key={y * 8 + x} x={x * q} y={y * q} width={q + 0.4} height={q + 0.4} fill={grey(src[y][x])} />, 'origineel')}
          {grid(S + g, (y, x) => { const on = kept.has(y * 8 + x), a = Math.min(1, Math.sqrt(Math.abs(c[y][x]) / 300)); return <rect key={y * 8 + x} x={x * q + 0.7} y={y * q + 0.7} width={q - 1.4} height={q - 1.4} fill={`color-mix(in srgb, var(--blue) ${Math.round(a * 100)}%, var(--paper-3))`} stroke={on ? 'var(--red)' : 'none'} strokeWidth={1.4} />; }, 'golven')}
          {grid(2 * (S + g), (y, x) => <rect key={y * 8 + x} x={x * q} y={y * q} width={q + 0.4} height={q + 0.4} fill={grey(out[y][x])} />, 'hersteld')}
        </svg>
      </div>
      <div className="readout"><span>bewaard <b>{keep}</b> van 64 getallen</span><span>gemiddelde fout <b className="r">{nl(err, 1)}</b> van 255</span></div>
      <div className="controls"><Slider id="dct-keep" label="golven" value={keep} min={1} max={64} step={1} onChange={setKeep} show={`${keep}`} /></div>
      <Seg options={Object.entries(BLOCKS).map(([v, o]) => ({ v, label: o.label }))} value={b} onChange={setB} />
    </Frame>
  );
}

// ---------- fouten opsporen ----------

const CHECKS = {
  ean: { label: 'Streepjescode', start: [4, 0, 0, 6, 3, 8, 1, 3, 3, 3, 9, 3, 1], w: [1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1], m: 10 },
  elf: { label: 'Elfproef', start: [1, 1, 1, 2, 2, 2, 3, 3, 3], w: [9, 8, 7, 6, 5, 4, 3, 2, -1], m: 11 },
} as const;

/** Pariteitsbit, streepjescode en elfproef: maak een fout en kijk of de controle hem ziet. */
export function CheckDigit({ mode0 = 'pariteit' }: { mode0?: 'pariteit' | 'ean' | 'elf' }) {
  const start = (m: string) => (m === 'pariteit' ? [1, 0, 1, 1, 0, 0, 1, 0] : [...CHECKS[m as 'ean' | 'elf'].start]);
  const [mode, setMode] = useState<'pariteit' | 'ean' | 'elf'>(mode0);
  const [d, setD] = useState<number[]>(() => start(mode0));
  const [sel, setSel] = useState(3);
  const orig = start(mode);
  const wrong = d.filter((v, i) => v !== orig[i]).length;
  const par = mode === 'pariteit';
  const def = par ? null : CHECKS[mode];
  const sum = par ? d.reduce((a, b) => a + b, 0) : d.reduce((a, v, i) => a + v * def!.w[i], 0);
  const m = par ? 2 : def!.m;
  const good = sum % m === 0;
  const cell = (i: number) => (
    <button key={i} aria-label={par ? `Bit ${i + 1} is ${d[i]}` : `Cijfer ${i + 1} is ${d[i]}`} aria-pressed={!par && sel === i} onClick={() => (par ? setD((o) => o.map((v, k) => (k === i ? 1 - v : v))) : setSel(i))}
      style={{ minHeight: 52, borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: 20, color: d[i] !== orig[i] ? 'var(--red)' : 'var(--ink)', background: par ? (i === 7 ? 'var(--blue-fill)' : 'var(--paper)') : i === d.length - 1 ? 'var(--blue-fill)' : 'var(--paper)', boxShadow: !par && sel === i ? 'inset 0 0 0 2px var(--red)' : 'inset 0 0 0 1px var(--line)' }}>
      {d[i]}{!par && <span style={{ display: 'block', fontSize: 11, color: 'var(--ink-2)' }}>×{String(def!.w[i]).replace('-', '−')}</span>}
    </button>
  );
  const last = sel >= d.length - 1;
  return (
    <Frame caption={par ? 'Zeven bits en één blauwe pariteitsbit, zo gekozen dat het aantal enen even is. Tik op een bit om hem onderweg te laten omvallen.' : 'Vermenigvuldig elk cijfer met zijn gewicht en tel op. Het laatste, blauwe cijfer is het controlecijfer. Tik op een cijfer en maak er een fout in.'}>
      <div style={{ display: 'grid', gridTemplateColumns: par ? 'repeat(4, 1fr)' : 'repeat(auto-fill, minmax(44px, 1fr))', gap: 4, padding: 4 }}>{d.map((_, i) => cell(i))}</div>
      <div className="readout" aria-live="polite">
        <span>{par ? 'aantal enen' : 'som'} <b>{sum}</b>{par ? (good ? ', even' : ', oneven') : <> · rest bij delen door {m}: <b>{((sum % m) + m) % m}</b></>}</span>
        <span>{good ? (wrong ? <b className="r">fout niet gezien!</b> : <b>in orde</b>) : <b className="bl">fout ontdekt</b>}</span>
        <span>{wrong === 0 ? 'niets veranderd' : par ? `${wrong} ${wrong === 1 ? 'bit' : 'bits'} omgevallen` : `${wrong} ${wrong === 1 ? 'cijfer' : 'cijfers'} anders`}</span>
      </div>
      <div className="seg">
        {!par && <button onClick={() => setD((o) => o.map((v, k) => (k === sel ? (v + 1) % 10 : v)))}>Cijfer +1</button>}
        {!par && <button disabled={last} onClick={() => setD((o) => o.map((v, k) => (k === sel ? o[sel + 1] : k === sel + 1 ? o[sel] : v)))}>Wissel met rechts</button>}
        <button onClick={() => setD(start(mode))}>Herstel</button>
      </div>
      <Seg options={[{ v: 'pariteit', label: 'Pariteit' }, { v: 'ean', label: 'Streepjescode' }, { v: 'elf', label: 'Elfproef' }]} value={mode} onChange={(v) => { setMode(v); setD(start(v)); setSel(3); }} />
    </Frame>
  );
}

// ---------- pariteit in twee richtingen ----------

const GRID0 = [[1, 0, 1, 1], [0, 0, 1, 0], [1, 1, 1, 0], [0, 1, 0, 0]];
const withParity = (g: number[][]) => { const r = g.map((x) => [...x, x.reduce((a, b) => a + b, 0) % 2]); return [...r, r[0].map((_, j) => r.reduce((a, x) => a + x[j], 0) % 2)]; };

/** Een rooster met controlebits per rij en per kolom: één omgedraaide kaart verraadt zichzelf. */
export function ParityGrid() {
  const [base, setBase] = useState(() => withParity(GRID0));
  const [g, setG] = useState(base);
  const badR = g.map((r) => r.reduce((a, b) => a + b, 0) % 2 === 1), badC = g[0].map((_, j) => g.reduce((a, r) => a + r[j], 0) % 2 === 1);
  const nr = badR.filter(Boolean).length, nc = badC.filter(Boolean).length;
  const flips = g.flat().filter((v, i) => v !== base.flat()[i]).length;
  const text = nr === 1 && nc === 1 ? `rij ${badR.indexOf(true) + 1} en kolom ${badC.indexOf(true) + 1} zijn oneven: daar zit de fout` : nr + nc === 0 ? (flips ? 'alles even, maar er zijn wel kaarten omgedraaid!' : 'alle rijen en kolommen zijn even') : 'er is iets mis, maar de plek is niet duidelijk';
  return (
    <Frame caption="De rij en kolom met stippellijn zijn toegevoegd: daardoor heeft elke rij en elke kolom een even aantal blauwe kaarten. Draai er één om.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(44px, 56px)) 24px', gap: 5, justifyContent: 'center', padding: 6 }}>
        {g.map((r, i) => [...r.map((v, j) => (
          <button key={`${i}-${j}`} aria-label={`Rij ${i + 1}, kolom ${j + 1}: ${v ? 'blauw' : 'leeg'}`} onClick={() => setG((o) => o.map((x, a) => x.map((y, b) => (a === i && b === j ? 1 - y : y))))}
            style={{ aspectRatio: '1', minHeight: 44, borderRadius: 8, cursor: 'pointer', border: i === 4 || j === 4 ? '2px dashed var(--ink-2)' : '2px solid var(--line)', background: nr === 1 && nc === 1 && badR[i] && badC[j] ? 'var(--red)' : v ? 'var(--blue)' : 'var(--paper)' }} />
        )), <span key={`r${i}`} style={{ alignSelf: 'center', color: 'var(--red)', fontWeight: 700 }}>{badR[i] ? '←' : ''}</span>])}
        {badC.map((b, j) => <span key={j} style={{ textAlign: 'center', color: 'var(--red)', fontWeight: 700, height: 20 }}>{b ? '↑' : ''}</span>)}
      </div>
      <div className="readout" aria-live="polite"><span>{text}</span></div>
      <div className="seg">
        <button onClick={() => { const n = withParity(Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => (Math.random() < 0.5 ? 1 : 0)))); setBase(n); setG(n); }}>Nieuwe kaarten</button>
        <button onClick={() => setG(base)}>Zet terug</button>
      </div>
    </Frame>
  );
}

// ---------- Hamming(7,4) ----------

// Volgorde: posities 1 t/m 7. Controlebits op 1, 2 en 4; positie i hoort bij kring k als bit k van i aanstaat.
const HPOS: Record<number, [number, number]> = { 1: [85, 88], 2: [235, 88], 3: [160, 72], 4: [160, 228], 5: [107, 163], 6: [213, 163], 7: [160, 131] };
const encode = (d: number[]) => { const [a, b, c, e] = d; return [a ^ b ^ e, a ^ c ^ e, a, b ^ c ^ e, b, c, e]; };
const syndrome = (w: number[]) => w.reduce((s, v, i) => (v ? s ^ (i + 1) : s), 0);

/** Hammingcode als drie overlappende kringen: elke kring moet een even aantal enen hebben. */
export function Hamming() {
  const [data, setData] = useState([1, 0, 1, 1]);
  const sent = encode(data);
  const [w, setW] = useState(sent);
  const s = syndrome(w);
  const diff = w.filter((v, i) => v !== sent[i]).length;
  const circ: [number, number, number][] = [[125, 115, 1], [195, 115, 2], [160, 178, 4]];
  const flip = (p: number) => setW((o) => o.map((v, i) => (i === p - 1 ? 1 - v : v)));
  return (
    <Frame caption="Vier bits bericht en drie blauwe controlebits. In elke kring hoort het aantal enen even te zijn. Tik op een bit om hem te laten omvallen: rode kringen kloppen niet meer.">
      <div style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" viewBox="0 0 320 272" style={{ width: '100%', maxWidth: 340 }} role="img" aria-label="Drie kringen met zeven bits">
          {circ.map(([x, y, k]) => <circle key={k} cx={x} cy={y} r={80} fill={s & k ? 'var(--red)' : 'var(--blue)'} fillOpacity={s & k ? 0.2 : 0.08} stroke={s & k ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={s & k ? 3 : 2} />)}
          {([[34, 44, 1], [286, 44, 2], [268, 240, 4]] as const).map(([x, y, k]) => <text key={k} x={x} y={y} textAnchor="middle" fontSize={13} fontWeight={700} fill={s & k ? 'var(--red)' : 'var(--ink-2)'}>kring {k}</text>)}
          {[1, 2, 3, 4, 5, 6, 7].map((p) => {
            const [x, y] = HPOS[p], ctl = p === 1 || p === 2 || p === 4;
            return (
              <g key={p} onClick={() => flip(p)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label={`Bit ${p} is ${w[p - 1]}`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(p); } }}>
                <circle cx={x} cy={y} r={24} fill="transparent" />
                <circle cx={x} cy={y} r={18} fill={ctl ? 'var(--blue)' : 'var(--paper)'} stroke={s === p ? 'var(--red)' : 'var(--ink)'} strokeWidth={s === p ? 4 : 1.5} />
                <text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fontFamily="var(--mono)" fill={ctl ? '#fff' : 'var(--ink)'}>{w[p - 1]}</text>
                <text x={x + 21} y={y - 12} textAnchor="middle" fontSize={11} fill="var(--ink-2)">{p}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="readout" aria-live="polite">
        <span>omgevallen: <b>{diff}</b></span>
        <span>{s === 0 ? (diff === 0 ? 'alle kringen kloppen' : <b className="r">alle kringen kloppen, maar het bericht is fout</b>) : <>verdachte: <b className="r">bit {s}</b></>}</span>
      </div>
      <div className="seg">
        <button disabled={s === 0} onClick={() => flip(s)}>Herstel de verdachte</button>
        <button onClick={() => { const n = Array.from({ length: 4 }, () => (Math.random() < 0.5 ? 1 : 0)); setData(n); setW(encode(n)); }}>Nieuw bericht</button>
        <button onClick={() => setW(sent)}>Begin opnieuw</button>
      </div>
    </Frame>
  );
}

// ---------- kanaal met ruis ----------

const HEART = ['0000000000000000', '0011110000111100', '0111111001111110', '1111111111111111', '1111111111111111', '1111111111111111', '1111111111111111', '1111111111111111', '0111111111111110', '0011111111111100', '0001111111111000', '0000111111110000', '0000011111100000', '0000001111000000', '0000000110000000', '0000000000000000'].flatMap((r) => Array.from(r, Number));
type Code = 'geen' | 'drie' | 'vijf' | 'hamming';
const CODES: Record<Code, { label: string; rate: number; text: string }> = {
  geen: { label: 'Geen code', rate: 1, text: '1' },
  drie: { label: '3× herhalen', rate: 1 / 3, text: '1/3' },
  vijf: { label: '5× herhalen', rate: 1 / 5, text: '1/5' },
  hamming: { label: 'Hamming', rate: 4 / 7, text: '4/7' },
};
function transmit(code: Code, p: number, seed: number) {
  const r = rng(seed), noisy = (b: number) => (r() < p ? 1 - b : b);
  if (code === 'hamming') {
    const out: number[] = [];
    for (let i = 0; i < HEART.length; i += 4) { const w = encode(HEART.slice(i, i + 4)).map(noisy), s = syndrome(w); if (s) w[s - 1] = 1 - w[s - 1]; out.push(w[2], w[4], w[5], w[6]); }
    return out;
  }
  const n = code === 'geen' ? 1 : code === 'drie' ? 3 : 5;
  return HEART.map((b) => { let c = 0; for (let i = 0; i < n; i++) c += noisy(b); return c * 2 > n ? 1 : 0; });
}

/** Een plaatje door een kanaal met ruis, met verschillende codes; en de grens van Shannon. */
export function Channel({ mode0 = 'beeld' }: { mode0?: 'beeld' | 'grens' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [code, setCode] = useState<Code>('geen');
  const [p, setP] = useState(0.1);
  const [seed, setSeed] = useState(1);
  const W = Math.min(w, 400);
  const modes = <Seg options={[{ v: 'beeld', label: 'Plaatje' }, { v: 'grens', label: 'Grens' }]} value={mode} onChange={setMode} />;
  const slider = <div className="controls"><Slider id="ch-p" label="kans op een fout" value={p} min={0} max={0.5} step={0.01} onChange={setP} show={nl(p)} /></div>;
  if (mode === 'grens') {
    const H = Math.round(Math.min(W * 0.72, 260));
    const sx = scale([0, 0.5], [40, W - 14]), sy = scale([0, 1.08], [H - 26, 8]);
    const cap = (x: number) => 1 - h2(x);
    const area = `${fnPath(cap, sx, sy, 200)} L${sx(0.5)} ${sy(0)} L${sx(0)} ${sy(0)} Z`;
    return (
      <Frame caption="Onder de lijn kun je zo betrouwbaar communiceren als je wilt, erboven nooit. De stippen zijn de codes bij de gekozen foutkans.">
        <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
          <svg className="fig" width={W} height={H} role="img" aria-label="Capaciteit van een kanaal met ruis">
            <path d={area} fill="var(--blue-fill)" stroke="none" />
            <Axes sx={sx} sy={sy} xStep={0.1} yStep={0.25} />
            <path d={fnPath(cap, sx, sy, 300)} fill="none" stroke="var(--blue)" strokeWidth={3} />
            <line x1={sx(p)} x2={sx(p)} y1={sy(0)} y2={sy(1)} stroke="var(--ink-3)" strokeDasharray="4 4" />
            {(Object.keys(CODES) as Code[]).map((c) => <g key={c}><circle cx={sx(p)} cy={sy(CODES[c].rate)} r={5} fill="var(--ink)" /><text x={sx(p) + (p > 0.3 ? -9 : 9)} y={sy(CODES[c].rate) + 4} textAnchor={p > 0.3 ? 'end' : 'start'} fontSize={12} fill="var(--ink)">{CODES[c].label}</text></g>)}
            <circle cx={sx(p)} cy={sy(cap(p))} r={7} fill="var(--red)" stroke="var(--paper)" strokeWidth={2} />
          </svg>
        </div>
        <div className="readout"><span>foutkans <b>{nl(p)}</b></span><span>grens <b className="r">{nl(cap(p))}</b> bit bericht per verstuurde bit</span></div>
        {slider}{modes}
      </Frame>
    );
  }
  const out = transmit(code, p, seed);
  const errs = out.filter((v, i) => v !== HEART[i]).length;
  const g = 14, S = (W - g) / 2, q = S / 16;
  const pic = (a: number[], ox: number, cmp?: number[]) => <g transform={`translate(${ox} 0)`}><rect width={S} height={S} fill="var(--paper)" stroke="var(--line)" />{a.map((v, i) => { const bad = cmp && cmp[i] !== v; return v || bad ? <rect key={i} x={(i % 16) * q} y={Math.floor(i / 16) * q} width={q + 0.3} height={q + 0.3} fill={bad ? 'var(--red)' : 'var(--ink)'} opacity={bad && !v ? 0.45 : 1} /> : null; })}</g>;
  const sentBits = Math.round(HEART.length / CODES[code].rate);
  return (
    <Frame caption="Links het verstuurde plaatje van 256 bits, rechts wat er na het herstellen overblijft. Rood is fout. Elke bit valt onderweg om met de gekozen kans.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={S} role="img" aria-label="Verstuurd en ontvangen plaatje">{pic(HEART, 0)}{pic(out, S + g, HEART)}</svg>
      </div>
      <div className="readout"><span>fout: <b className="r">{errs}</b> van 256</span><span>verstuurd: <b>{sentBits}</b> bits</span><span>snelheid <b>{CODES[code].text}</b></span></div>
      {slider}
      <Seg options={(Object.keys(CODES) as Code[]).map((v) => ({ v, label: CODES[v].label }))} value={code} onChange={setCode} />
      <div className="seg"><button onClick={() => setSeed((s) => s + 1)}>Verstuur opnieuw</button></div>
      {modes}
    </Frame>
  );
}
