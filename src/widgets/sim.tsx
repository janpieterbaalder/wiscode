import { useMemo, useState } from 'react';
import { Axes, Frame, Seg, Slider, reduceMotion, scale, useInterval, useWidth } from './kit';

// Figuren voor de cursus Simuleren met toeval.

const nl = (v: number, d = 2) => v.toFixed(d).replace('.', ',').replace('-', '−');
const seed0 = () => 1 + Math.floor(Math.random() * 1e6);

/** Klein toevalsgeneratortje met een zaad, zodat een figuur herhaalbaar is (mulberry32). */
function rng(a: number) {
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- een rad van zestien getallen ----------

const RULES = [{ v: '5,3', label: '5x + 3' }, { v: '3,3', label: '3x + 3' }, { v: '4,3', label: '4x + 3' }, { v: '1,1', label: 'x + 1' }];

/** x → (a·x + c) mod 16 als sprongen op een klok. */
export function RandomWheel() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [rule, setRule] = useState('5,3');
  const [z, setZ] = useState(1);
  const [n, setN] = useState(3);
  const [a, c] = rule.split(',').map(Number);
  const seq = [z]; while (seq.length <= 17) seq.push((a * seq[seq.length - 1] + c) % 16);
  let mu = 0, period = 0; for (let j = 1; j <= 16 && !period; j++) { const i = seq.indexOf(seq[j]); if (i < j) { period = j - i; mu = i; } }
  const last = mu + period, k = Math.min(n, last), W = Math.min(w, 300), R = W / 2 - 24, P = (v: number) => { const t = (v / 16) * 2 * Math.PI - Math.PI / 2; return [W / 2 + R * Math.cos(t), W / 2 + R * Math.sin(t)]; };
  return (
    <Frame caption="De computer springt van getal naar getal met één vaste som. Alleen de rest bij delen door 16 telt.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}>
        <svg className="fig" width={W} height={W} role="img" aria-label={`Sprongen: ${seq.slice(0, k + 1).join(', ')}`} style={{ width: W }}>
          {seq.slice(0, k).map((v, i) => { const [x, y] = P(v), [p, q] = P(seq[i + 1]); return <line key={i} x1={x} y1={y} x2={p} y2={q} stroke={i === k - 1 ? 'var(--red)' : 'var(--blue)'} strokeWidth={i === k - 1 ? 3 : 1.6} opacity={i === k - 1 ? 1 : 0.65} />; })}
          {Array.from({ length: 16 }, (_, v) => { const [x, y] = P(v), used = seq.slice(0, k + 1).includes(v), now = seq[k] === v; return <g key={v}><circle cx={x} cy={y} r={15} fill={now ? 'var(--red)' : used ? 'var(--blue)' : 'var(--paper)'} stroke={used ? 'none' : 'var(--ink-3)'} /><text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: used ? 'var(--paper)' : 'var(--ink-2)' }}>{v}</text></g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>rij <b>{seq.slice(0, k + 1).join(' ')}</b></span>{k === last && <span>herhaalt na <b className={period === 16 ? 'bl' : 'r'}>{period}</b></span>}</div>
      <div className="seg"><button disabled={k === last} onClick={() => setN(k + 1)}>Volgend getal</button><button disabled={k === last} onClick={() => setN(17)}>Tot hij herhaalt</button><button onClick={() => setN(0)}>Opnieuw</button></div>
      <Seg options={RULES} value={rule} onChange={(v) => { setRule(v); setN(0); }} />
      <div className="controls"><Slider id="rad-z" label="zaad" value={z} min={0} max={15} step={1} onChange={(v) => { setZ(v); setN(0); }} /></div>
    </Frame>
  );
}

// ---------- verborgen vlakken ----------

/** Drietallen uit een slechte en een goede generator, als wolk die je draait. */
export function HiddenPlanes() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [bad, setBad] = useState(true);
  const [deg, setDeg] = useState(20);
  const pts = useMemo(() => { let x = 1; const g = rng(7), f = bad ? () => { x = (65539 * x) % 2147483648; return x / 2147483648; } : g; return Array.from({ length: 1400 }, () => [f() - 0.5, f() - 0.5, f() - 0.5]); }, [bad]);
  const W = Math.min(w, 330), S = (W - 30) / 1.42, t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
  return (
    <Frame caption="Elke stip is een drietal getallen achter elkaar, getekend in een kubus: links-rechts, voor-achter en omhoog. Draai de kubus rond.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}>
        <svg className="fig" width={W} height={S + 16} role="img" aria-label="Wolk van punten in een draaiende kubus" style={{ width: W }}>
          {pts.map(([x, y, z], i) => <circle key={i} cx={W / 2 + S * (c * y - s * x)} cy={8 + S / 2 - S * z} r={1.5} fill={bad ? 'var(--red)' : 'var(--blue)'} />)}
        </svg>
      </div>
      <div className="controls"><Slider id="vlak-d" label="draaien" value={deg} min={0} max={90} step={1} onChange={setDeg} show={`${deg}°`} /></div>
      <Seg options={[{ v: 1, label: 'RANDU' }, { v: 0, label: 'goede generator' }]} value={bad ? 1 : 0} onChange={(v) => setBad(!!v)} />
    </Frame>
  );
}

// ---------- pi met stippen ----------

/** Stippen in een vierkant, en hoe de schatting van pi tot rust komt. */
export function PiDots() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [seed, setSeed] = useState(4);
  const [n, setN] = useState(0);
  const W = Math.min(w, 260), MAX = 100000;
  const { hit, inn, out, line } = useMemo(() => {
    const g = rng(seed); let hit = 0, inn = '', out = '', next = 1; const line: [number, number][] = [];
    for (let i = 1; i <= n; i++) { const x = g(), y = g(), ok = x * x + y * y < 1; if (ok) hit++; if (i <= 2500) { const p = `M${(x * W).toFixed(1)} ${(W - y * W).toFixed(1)}h.01`; if (ok) inn += p; else out += p; } if (i >= next || i === n) { line.push([i, (4 * hit) / i]); next = Math.max(i + 1, i * 1.08); } }
    return { hit, inn, out, line };
  }, [n, seed, W]);
  const est = n ? (4 * hit) / n : 0, V = Math.min(w, 420), sx = scale([0, 5], [34, V - 12]), sy = scale([2.5, 3.8], [122, 8]), cl = (v: number) => Math.max(2.5, Math.min(3.8, v));
  const funnel = (s: number) => Array.from({ length: 60 }, (_, i) => { const e = (i / 59) * 5; return `${i ? 'L' : 'M'}${sx(e)} ${sy(cl(Math.PI + (s * 3.28) / 10 ** (e / 2)))}`; }).join('');
  return (
    <Frame caption="Onder: de schatting na elke stip. Elke stap naar rechts is tien keer zo veel stippen. In ongeveer 95 van de 100 gevallen blijft de lijn aan het eind binnen de stippellijnen.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center', gap: 10 }}>
        <svg className="fig" width={W} height={W} role="img" aria-label={`${n} stippen, waarvan ${hit} in de kwartcirkel`} style={{ width: W, boxSizing: 'content-box', border: '1px solid var(--line)', background: 'var(--paper)' }}>
          <path d={`M0 ${W}V0A${W} ${W} 0 0 1 ${W} ${W}Z`} fill="var(--red)" opacity={0.12} />
          <path d={inn || 'M0 0'} stroke="var(--red)" strokeWidth={n > 800 ? 2.4 : 4.5} strokeLinecap="round" /><path d={out || 'M0 0'} stroke="var(--blue)" strokeWidth={n > 800 ? 2.4 : 4.5} strokeLinecap="round" />
          <path d={`M0 0A${W} ${W} 0 0 1 ${W} ${W}`} fill="none" stroke="var(--ink)" strokeWidth={2} />
        </svg>
        <svg className="fig" width={V} height={144} role="img" aria-label="Schatting tegen aantal stippen" style={{ width: V }}>
          {[0, 1, 2, 3, 4].map((e) => <text key={e} x={sx(e)} y={138} textAnchor="middle" fontSize={11}>{(10 ** e).toLocaleString('nl-NL')}</text>)}
          <line x1={sx(0)} x2={sx(5)} y1={sy(Math.PI)} y2={sy(Math.PI)} stroke="var(--ink-3)" /><text x={28} y={sy(Math.PI) + 5} textAnchor="end" fontSize={15}>π</text>
          <path d={funnel(1)} fill="none" stroke="var(--ink-3)" strokeDasharray="4 4" /><path d={funnel(-1)} fill="none" stroke="var(--ink-3)" strokeDasharray="4 4" />
          {line.length > 0 && <path d={line.map(([i, v], k) => `${k ? 'L' : 'M'}${sx(Math.log10(i))} ${sy(cl(v))}`).join('')} fill="none" stroke="var(--red)" strokeWidth={2.4} />}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>stippen <b>{n.toLocaleString('nl-NL')}</b></span><span>binnen <b className="r">{hit.toLocaleString('nl-NL')}</b></span>{n > 0 && <><span>schatting <b className="r">{nl(est, 4)}</b></span><span>ernaast <b>{nl(Math.abs(est - Math.PI), 4)}</b></span></>}</div>
      <div className="seg">{[10, 100, 1000, 10000].map((k) => <button key={k} disabled={n + k > MAX} onClick={() => setN(n + k)}>+{k.toLocaleString('nl-NL')}</button>)}<button onClick={() => { setN(0); setSeed(seed0()); }}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- de dronkenmanswandeling ----------

const STEP = [[1, 0], [-1, 0], [0, 1], [0, -1]], WALKERS = 300, LONG = 400;

/** Eén wandeling, of driehonderd tegelijk, met de cirkel van straal √n. */
export function DrunkWalk({ crowd = false }: { crowd?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [many, setMany] = useState(crowd);
  const [seed, setSeed] = useState(11);
  const [n, setN] = useState(100);
  const paths = useMemo(() => { const g = rng(seed); return Array.from({ length: WALKERS }, () => { const p = new Int16Array(2 * LONG + 2); for (let i = 1; i <= LONG; i++) { const s = STEP[Math.floor(g() * 4)]; p[2 * i] = p[2 * i - 2] + s[0]; p[2 * i + 1] = p[2 * i - 1] + s[1]; } return p; }); }, [seed]);
  const W = Math.min(w, 330), M = 44, s = scale([-M, M], [0, W]), p = paths[0];
  let d = 'M' + s(0) + ' ' + s(0); for (let i = 1; i <= n; i++) d += `L${s(p[2 * i]).toFixed(1)} ${s(p[2 * i + 1]).toFixed(1)}`;
  const sq = paths.map((q) => q[2 * n] ** 2 + q[2 * n + 1] ** 2), rms = Math.sqrt(sq.reduce((a, b) => a + b, 0) / WALKERS);
  return (
    <Frame caption="Elke stap gaat naar een willekeurige kant: noord, oost, zuid of west. De stippelcirkel heeft als straal de wortel van het aantal stappen.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}>
        <svg className="fig" width={W} height={W} role="img" aria-label={many ? `${WALKERS} wandelaars na ${n} stappen` : `Eén wandeling van ${n} stappen`} style={{ width: W, background: 'var(--paper)', border: '1px solid var(--line)' }}>
          {many ? paths.map((q, i) => <circle key={i} cx={s(q[2 * n])} cy={s(q[2 * n + 1])} r={2.6} fill="var(--blue)" opacity={0.7} />) : <><path d={d} fill="none" stroke="var(--blue)" strokeWidth={2} strokeLinejoin="round" /><circle cx={s(p[2 * n])} cy={s(p[2 * n + 1])} r={6} fill="var(--red)" /></>}
          <circle cx={s(0)} cy={s(0)} r={(Math.sqrt(n) * W) / (2 * M)} fill="none" stroke="var(--red)" strokeWidth={2.6} strokeDasharray="6 4" /><circle cx={s(0)} cy={s(0)} r={4} fill="var(--ink)" />
        </svg>
      </div>
      <div className="readout" aria-live="polite">{many ? <span>typische afstand <b className="bl">{nl(rms, 1)}</b></span> : <span>afstand <b className="r">{nl(Math.sqrt(sq[0]), 1)}</b></span>}<span>wortel van {n} is <b className="r">{nl(Math.sqrt(n), 1)}</b></span></div>
      <div className="controls"><Slider id="dronk-n" label="stappen" value={n} min={0} max={LONG} step={1} onChange={setN} show={String(n)} /></div>
      <div className="seg"><button aria-pressed={!many} onClick={() => setMany(false)}>één wandelaar</button><button aria-pressed={many} onClick={() => setMany(true)}>300 wandelaars</button><button onClick={() => setSeed(seed0())}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- een ziekte in een dorp ----------

type Village = { st: Uint8Array; round: number; seed: number };
const PEOPLE = 400, CONTACTS = 4;
function village(imm: number, seed: number): Village {
  const g = rng(seed), st = new Uint8Array(PEOPLE), order = Array.from({ length: PEOPLE }, (_, i) => i);
  for (let i = PEOPLE - 1; i > 0; i--) { const j = Math.floor(g() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  for (let i = 0; i < Math.round((imm / 100) * PEOPLE); i++) st[order[i]] = 3;
  st[order[PEOPLE - 1]] = 1;
  return { st, round: 0, seed };
}

/** Elke zieke ontmoet vier willekeurige mensen en steekt ze misschien aan. */
export function Village() {
  const [R, setR] = useState(1.5);
  const [imm, setImm] = useState(0);
  const [v, setV] = useState<Village>(() => village(0, 5));
  const [run, setRun] = useState(false);
  const count = [0, 0, 0, 0]; v.st.forEach((x) => count[x]++);
  const step = () => setV((o) => { const g = rng(o.seed * 1000 + o.round), st = o.st.slice(); o.st.forEach((x, i) => { if (x !== 1) return; st[i] = 2; for (let k = 0; k < CONTACTS; k++) { const j = Math.floor(g() * PEOPLE); if (g() < R / CONTACTS && o.st[j] === 0 && st[j] === 0) st[j] = 1; } }); return { ...o, st, round: o.round + 1 }; });
  const over = count[1] === 0;
  useInterval(step, run && !over ? 500 : null);
  const reset = (i = imm) => { setV(village(i, seed0())); setRun(false); };
  const COL = ['var(--paper-3)', 'var(--red)', 'var(--ink-3)', 'var(--blue)'];
  return (
    <Frame caption="Vierhonderd mensen. Elke ronde ontmoet een zieke vier willekeurige mensen. Daarna is hij beter en kan hij het niet meer krijgen.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(25, 1fr)', gap: 2 }} role="img" aria-label={`${count[0]} vatbaar, ${count[1]} ziek, ${count[2]} hersteld`}>{Array.from(v.st, (x, i) => <span key={i} style={{ aspectRatio: '1', borderRadius: '50%', background: COL[x], border: x === 0 ? '1px solid var(--ink-3)' : `1px solid ${COL[x]}` }} />)}</div>
      <div className="readout" aria-live="polite"><span>ronde <b>{v.round}</b></span><span>vatbaar <b>{count[0]}</b></span><span>ziek <b className="r">{count[1]}</b></span><span>hersteld <b>{count[2]}</b></span>{imm > 0 && <span>ingeënt <b className="bl">{count[3]}</b></span>}{over && <span>voorbij</span>}</div>
      <div className="seg"><button disabled={over} onClick={step}>Volgende ronde</button><button disabled={over} onClick={() => setRun((r) => !r)}>{run && !over ? 'Pauze' : 'Speel af'}</button><button onClick={() => reset()}>Opnieuw</button></div>
      <div className="controls"><Slider id="dorp-r" label="elke zieke steekt gemiddeld aan" value={R} min={0.5} max={4} step={0.25} onChange={setR} show={nl(R)} /><Slider id="dorp-i" label="vooraf ingeënt" value={imm} min={0} max={90} step={5} onChange={(i) => { setImm(i); reset(i); }} show={`${imm}%`} /></div>
    </Frame>
  );
}

/** Het SIR-model in stappen van een dag. */
export function SirCurve() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [b, setB] = useState(0.4);
  const [imm, setImm] = useState(0);
  const N = 1000, g = 0.1, D = 200, H = 210;
  const { rows, peak, day, total } = useMemo(() => { let S = N * (1 - imm / 100) - 1, I = 1, R = 0; const rows = [[S, I, R]], S0 = S; for (let t = 0; t < D; t++) { const a = (b * S * I) / N, h = g * I; S -= a; I += a - h; R += h; rows.push([S, I, R]); } let day = 0; rows.forEach((r, i) => { if (r[1] > rows[day][1]) day = i; }); return { rows, peak: rows[day][1], day, total: S0 - S + 1 }; }, [b, imm]);
  const W = Math.min(w, 460), sx = scale([0, D], [40, W - 12]), sy = scale([0, N], [H - 24, 8]), P = (k: number) => rows.map((r, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(r[k]).toFixed(1)}`).join('');
  return (
    <Frame caption="Een stad met 1000 mensen, en één zieke op dag 0. Wie ziek is, geneest met een kans van 10% per dag. Onder de stippellijn is er plek in het ziekenhuis.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Piek van ${Math.round(peak)} zieken op dag ${day}`}>
          <Axes sx={sx} sy={sy} xStep={50} yStep={250} />
          <line x1={sx(0)} x2={sx(D)} y1={sy(150)} y2={sy(150)} stroke="var(--ink-2)" strokeDasharray="5 4" />
          <path d={P(0)} fill="none" stroke="var(--blue)" strokeWidth={2.4} /><path d={P(2)} fill="none" stroke="var(--ink-3)" strokeWidth={2.4} />
          <path d={`${P(1)}L${sx(D)} ${sy(0)}L${sx(0)} ${sy(0)}Z`} fill="var(--red)" opacity={0.18} /><path d={P(1)} fill="none" stroke="var(--red)" strokeWidth={3} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span><b className="bl">vatbaar</b></span><span><b className="r">ziek</b></span><span style={{ color: 'var(--ink-3)' }}><b style={{ color: 'inherit' }}>hersteld</b></span></div>
      <div className="readout"><span>R₀ is <b>{nl(b / g, 1)}</b></span><span>piek <b className="r">{Math.round(peak)}</b> op dag <b>{day}</b></span><span>totaal ziek geweest <b>{Math.round(total)}</b></span></div>
      <div className="controls"><Slider id="sir-b" label="besmettingen per zieke per dag" value={b} min={0.05} max={0.6} step={0.01} onChange={setB} show={nl(b)} /><Slider id="sir-i" label="vooraf immuun" value={imm} min={0} max={90} step={5} onChange={setImm} show={`${imm}%`} /></div>
    </Frame>
  );
}

// ---------- een rij cellen ----------

/** Een cellulaire automaat op één rij: elke nieuwe rij onder de vorige. */
export function RowRule({ r0 = 90 }: { r0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [rule, setRule] = useState(r0);
  const [rows, setRows] = useState(48);
  const W = Math.min(w, 440), C = 97, c = W / C;
  const d = useMemo(() => { let row = new Uint8Array(C + 100); row[(C + 99) / 2 | 0] = 1; const off = 50; let d = ''; for (let y = 0; y < rows; y++) { for (let x = 0; x < C; x++) if (row[x + off]) d += `M${(x * c).toFixed(2)} ${(y * c).toFixed(2)}h${(c + 0.05).toFixed(2)}v${(c + 0.05).toFixed(2)}h-${(c + 0.05).toFixed(2)}z`; const nx = new Uint8Array(row.length), L = row.length; for (let x = 0; x < L; x++) nx[x] = (rule >> (4 * row[(x + L - 1) % L] + 2 * row[x] + row[(x + 1) % L])) & 1; row = nx; } return d; }, [rule, rows, c]);
  const cell = (on: number, k: number) => <span key={k} style={{ width: 15, height: 15, background: on ? 'var(--red)' : 'var(--paper)', border: '1px solid var(--ink-3)' }} />;
  return (
    <Frame caption="Boven: één cel staat aan. Elke rij daaronder volgt uit de rij erboven. Tik op een van de acht regeltjes om hem om te zetten.">
      <div ref={ref}><svg className="fig" width={W} height={c * 48} role="img" aria-label={`Patroon van regel ${rule}`} style={{ background: 'var(--paper)' }}><path d={d || 'M0 0'} fill="var(--red)" /></svg></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, margin: '10px 0' }}>{[7, 6, 5, 4, 3, 2, 1, 0].map((p) => { const on = (rule >> p) & 1; return <button key={p} aria-label={`Patroon ${p.toString(2).padStart(3, '0')} geeft ${on}`} onClick={() => setRule(rule ^ (1 << p))} style={{ display: 'grid', justifyItems: 'center', gap: 3, minHeight: 50, padding: 6, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--paper-2)', cursor: 'pointer' }}><span style={{ display: 'flex' }}>{[(p >> 2) & 1, (p >> 1) & 1, p & 1].map(cell)}</span>{cell(on, 9)}</button>; })}</div>
      <div className="readout" aria-live="polite"><span>regel <b className="r">{rule}</b></span></div>
      <Seg options={[90, 30, 110, 250].map((v) => ({ v, label: `Regel ${v}` }))} value={rule} onChange={setRule} />
      <div className="controls"><Slider id="rij-n" label="rijen" value={rows} min={1} max={48} step={1} onChange={setRows} show={String(rows)} /></div>
    </Frame>
  );
}

// ---------- Conways Game of Life ----------

const K = 4096, key = (x: number, y: number) => (y + 1000) * K + x + 1000;
const parse = (rows: string[], dx: number, dy: number) => rows.flatMap((r, y) => [...r].flatMap((ch, x) => (ch === 'O' ? [key(x + dx, y + dy)] : [])));
const SHAPES = {
  klein: { label: 'Kleine vormen', cols: 16, rows: 12, cells: [...parse(['OO', 'OO'], 2, 2), ...parse(['OOO'], 8, 3), ...parse(['.OO.', 'O..O', '.OO.'], 2, 7), ...parse(['.OOO', 'OOO.'], 9, 8)] },
  glider: { label: 'Zwever', cols: 16, rows: 12, cells: parse(['.O.', '..O', 'OOO'], 1, 1) },
  rpent: { label: 'Vijf cellen', cols: 40, rows: 30, cells: parse(['.OO', 'OO.', '.O.'], 18, 13) },
  kanon: { label: 'Kanon', cols: 40, rows: 30, cells: parse(['........................O...........', '......................O.O...........', '............OO......OO............OO', '...........O...O....OO............OO', 'OO........O.....O...OO..............', 'OO........O...O.OO....O.O...........', '..........O.....O.......O...........', '...........O...O....................', '............OO......................'], 2, 2) },
  leeg: { label: 'Leeg', cols: 16, rows: 12, cells: [] as number[] },
};
type Shape = keyof typeof SHAPES;
function lifeStep(cells: Set<number>, cols: number, rows: number) {
  const n = new Map<number, number>();
  for (const k of cells) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) { const q = k + a * K + b; n.set(q, (n.get(q) ?? 0) + 1); }
  const out = new Set<number>();
  for (const [k, c] of n) if (c === 3 || (c === 2 && cells.has(k))) { const x = (k % K) - 1000, y = Math.floor(k / K) - 1000; if (x > -25 && y > -25 && x < cols + 25 && y < rows + 25) out.add(k); }
  return out;
}

/** Het spel van het leven: teken cellen en laat ze lopen. */
export function Life({ s0 = 'klein' }: { s0?: Shape }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [shape, setShape] = useState<Shape>(s0);
  const [st, setSt] = useState({ cells: new Set(SHAPES[s0].cells), gen: 0 });
  const [run, setRun] = useState(false);
  const { cols, rows } = SHAPES[shape], W = Math.min(w, 440), c = W / cols, H = c * rows;
  const step = () => setSt((o) => ({ cells: lifeStep(o.cells, cols, rows), gen: o.gen + 1 }));
  useInterval(step, run ? (reduceMotion() ? 600 : cols > 20 ? 90 : 260) : null);
  const load = (s: Shape) => { setShape(s); setSt({ cells: new Set(SHAPES[s].cells), gen: 0 }); setRun(false); };
  let d = ''; for (const k of st.cells) { const x = (k % K) - 1000, y = Math.floor(k / K) - 1000; if (x >= 0 && y >= 0 && x < cols && y < rows) d += `M${(x * c + 0.5).toFixed(1)} ${(y * c + 0.5).toFixed(1)}h${(c - 1).toFixed(1)}v${(c - 1).toFixed(1)}h-${(c - 1).toFixed(1)}z`; }
  let grid = ''; for (let i = 0; i <= cols; i++) grid += `M${i * c} 0V${H}`; for (let i = 0; i <= rows; i++) grid += `M0 ${i * c}H${W}`;
  const tap = (e: React.PointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(), k = key(Math.floor((e.clientX - r.left) / c), Math.floor((e.clientY - r.top) / c)); setSt((o) => { const s = new Set(o.cells); if (!s.delete(k)) s.add(k); return { ...o, cells: s }; }); };
  return (
    <Frame caption="Levend blijft levend bij twee of drie levende buren. Dood wordt levend bij precies drie. Tik op een vakje om een cel te zetten of weg te halen.">
      <div ref={ref} style={{ display: 'grid', justifyItems: 'center' }}><svg className="fig" width={W} height={H} role="img" aria-label={`Generatie ${st.gen}, ${st.cells.size} levende cellen`} onPointerDown={tap} style={{ width: W, background: 'var(--paper)', cursor: 'pointer' }}><path d={grid} stroke="var(--line)" strokeWidth={0.7} /><path d={d || 'M0 0'} fill="var(--red)" /></svg></div>
      <div className="readout" aria-live="polite"><span>generatie <b>{st.gen}</b></span><span>levend <b className="r">{st.cells.size}</b></span></div>
      <div className="seg"><button onClick={() => setRun((r) => !r)}>{run ? 'Pauze' : 'Speel af'}</button><button disabled={run} onClick={step}>Eén stap</button><button onClick={() => load(shape)}>Opnieuw</button></div>
      <Seg options={(Object.keys(SHAPES) as Shape[]).map((v) => ({ v, label: SHAPES[v].label }))} value={shape} onChange={load} />
    </Frame>
  );
}

// ---------- hoe vaak herhalen? ----------

/** Dertig keer dezelfde simulatie, bij vier verschillende aantallen worpen. */
export function Replications() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [seed, setSeed] = useState(3);
  const p = 10 / 36, NS = [10, 100, 1000, 10000], W = Math.min(w, 460), sx = scale([0, 0.6], [14, W - 14]), H = 246;
  const res = useMemo(() => { const g = rng(seed); return NS.map((n) => Array.from({ length: 30 }, () => { let k = 0; for (let i = 0; i < n; i++) if (Math.floor(g() * 6) + Math.floor(g() * 6) >= 7) k++; return k / n; })); }, [seed]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Frame caption="De vraag: hoe groot is de kans dat twee dobbelstenen samen 9 of meer geven? Elke stip is één complete simulatie. Bij elk aantal worpen doen we het dertig keer.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label="Uitkomsten van simulaties bij 10, 100, 1000 en 10000 worpen">
          {NS.map((n, i) => { const y = 34 + i * 52, s = 2 * Math.sqrt((p * (1 - p)) / n), a = Math.max(0, p - s), b = Math.min(0.6, p + s); return <g key={n}><rect x={sx(a)} y={y - 12} width={sx(b) - sx(a)} height={24} rx={5} fill="var(--blue)" opacity={0.2} />{res[i].map((v, k) => <circle key={k} cx={sx(Math.min(0.6, v))} cy={y + (((k * 7) % 13) - 6) * 1.2} r={3.4} fill="var(--red)" opacity={0.75} />)}<text x={W - 14} y={y - 16} textAnchor="end" fontSize={12.5}>{n.toLocaleString('nl-NL')} worpen</text></g>; })}
          <line x1={sx(p)} x2={sx(p)} y1={8} y2={H - 28} stroke="var(--ink)" strokeWidth={1.5} />
          <line x1={sx(0)} x2={sx(0.6)} y1={H - 26} y2={H - 26} stroke="var(--ink-3)" />{[0, 0.2, 0.4, 0.6].map((v) => <text key={v} x={sx(v)} y={H - 9} textAnchor="middle" fontSize={12}>{nl(v, 1)}</text>)}
        </svg>
      </div>
      <div className="readout" aria-live="polite">{NS.map((n, i) => <span key={n}>{n.toLocaleString('nl-NL')}: <b>{nl(Math.min(...res[i]))}</b> tot <b>{nl(Math.max(...res[i]))}</b></span>)}</div>
      <div className="seg"><button onClick={() => setSeed(seed0())}>Alles opnieuw</button></div>
    </Frame>
  );
}
