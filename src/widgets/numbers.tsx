import { useMemo, useState } from 'react';
import { Seg, Slider, useInterval, useWidth, Frame, reduceMotion, fmt, scale } from './kit';

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/** Modulair rekenen op een klok: optellen, vermenigvuldigen, machten. */
export function ModClock({ n0 = 12, a0 = 5, op0 = 'add' }: { n0?: number; a0?: number; op0?: 'add' | 'mul' | 'pow' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(n0);
  const [a, setA] = useState(a0);
  const [op, setOp] = useState(op0);
  const h = Math.round(Math.min(380, Math.max(240, w * 0.62)));
  const R = h / 2 - 30, cx = Math.min(w / 2, R + 40), cy = h / 2;
  const pos = (k: number) => [cx + R * Math.sin((2 * Math.PI * k) / n), cy - R * Math.cos((2 * Math.PI * k) / n)];
  // reeks: optellen: 0, a, 2a, … ; vermenigvuldigen: k ↦ a·k (permutatie) ; machten: 1, a, a², …
  const seq: number[] = [];
  if (op === 'add') { let x = 0; for (let i = 0; i <= n; i++) { seq.push(x); x = (x + a) % n; if (x === 0) { seq.push(0); break; } } }
  if (op === 'pow') { let x = 1 % n; const seen = new Set<number>(); while (!seen.has(x)) { seen.add(x); seq.push(x); x = (x * a) % n; } seq.push(x); }
  const chords = op === 'mul' ? Array.from({ length: n }, (_, k) => [k, (a * k) % n]) : seq.slice(1).map((v, i) => [seq[i], v]);
  const cycle = op === 'add' ? seq.length - 1 : op === 'pow' ? seq.length - 1 - seq.indexOf(seq[seq.length - 1]) : 0;
  const reached = new Set(op === 'mul' ? chords.map((c) => c[1]) : seq);
  return (
    <Frame caption={op === 'add' ? `Stap telkens ${a} verder. Je bereikt alle ${n} getallen precies als ggd(${a}, ${n}) = 1.` : op === 'mul' ? `Elke k gaat naar ${a}·k mod ${n}.` : `Machten van ${a} modulo ${n}: 1, ${a}, ${a}², … tot het zich herhaalt.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Modulaire klok">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--line)" strokeWidth={2} />
          {chords.map(([f, t], i) => {
            const [x1, y1] = pos(f), [x2, y2] = pos(t);
            return f === t ? <circle key={i} cx={x1} cy={y1} r={12} fill="none" stroke="var(--red)" strokeWidth={1.6} /> : <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--red)" strokeWidth={1.8} opacity={0.85} />;
          })}
          {Array.from({ length: n }, (_, k) => {
            const [x, y] = pos(k);
            const on = reached.has(k);
            return <g key={k}><circle cx={x} cy={y} r={n > 24 ? 4 : 11} fill={on ? 'var(--ink)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth={1.5} />{n <= 24 && <text x={x} y={y + 4} textAnchor="middle" style={{ fill: on ? 'var(--paper)' : 'var(--ink)', fontSize: 11, fontWeight: 700 }}>{k}</text>}</g>;
          })}
          {w > 460 && (
            <g>
              <text x={cx + R + 40} y={40} style={{ fontSize: 14, fill: 'var(--ink)', fontWeight: 700 }}>{op === 'mul' ? `k ↦ ${a}k mod ${n}` : op === 'add' ? `+${a} mod ${n}` : `${a}ᵏ mod ${n}`}</text>
              <foreignObject x={cx + R + 40} y={52} width={w - cx - R - 50} height={h - 60}>
                <div style={{ font: '13px/1.6 var(--mono)', color: 'var(--ink-2)', overflowWrap: 'anywhere' }}>{op === 'mul' ? Array.from({ length: n }, (_, k) => (a * k) % n).join(' ') : seq.join(' → ')}</div>
              </foreignObject>
            </g>
          )}
        </svg>
      </div>
      <div className="readout">
        <span>ggd({a}, {n}) = <b>{gcd(a, n)}</b></span>
        {op !== 'mul' && <span>cyclus­lengte = <b>{cycle}</b></span>}
        <span>bereikt = <b>{reached.size} / {n}</b></span>
      </div>
      <div className="controls">
        <Slider id="mod-n" label="modulus n" value={n} min={2} max={40} step={1} onChange={(v) => { setN(v); setA((x) => Math.min(x, v - 1)); }} show={String(n)} />
        <Slider id="mod-a" label="a" value={a} min={1} max={Math.max(1, n - 1)} step={1} onChange={setA} show={String(a)} />
      </div>
      <Seg options={[{ v: 'add', label: 'Optellen' }, { v: 'mul', label: 'Vermenigvuldigen' }, { v: 'pow', label: 'Machten' }]} value={op} onChange={setOp} />
    </Frame>
  );
}

/** Algoritme van Euclides als tegels: vierkanten afhakken van een rechthoek. */
export function Euclid({ a0 = 21, b0 = 9 }: { a0?: number; b0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [a, setA] = useState(a0);
  const [b, setB] = useState(b0);
  const steps = useMemo(() => {
    const s: { a: number; b: number; q: number; r: number }[] = [];
    let x = Math.max(a, b), y = Math.min(a, b);
    while (y > 0) { s.push({ a: x, b: y, q: Math.floor(x / y), r: x % y }); [x, y] = [y, x % y]; }
    return s;
  }, [a, b]);
  const g = steps.length ? steps[steps.length - 1].b : Math.max(a, b);
  const big = Math.max(a, b), small = Math.min(a, b);
  const h = Math.round(Math.min(320, Math.max(160, (w - 8) * (small / big))));
  const k = Math.min((w - 8) / big, (h - 8) / small);
  // tegels tekenen
  const tiles: React.ReactNode[] = [];
  let X = 4, Y = 4, cw = big, ch = small, horiz = true, idx = 0;
  const cols = ['var(--red)', 'var(--blue)', 'var(--ink)', 'var(--ink-3)'];
  for (const st of steps) {
    for (let i = 0; i < st.q; i++) {
      const s = st.b;
      tiles.push(<rect key={tiles.length} x={X + (horiz ? i * s * k : 0)} y={Y + (horiz ? 0 : i * s * k)} width={s * k - 1.5} height={s * k - 1.5} fill={`color-mix(in srgb, ${cols[idx % 4]} 18%, var(--paper))`} stroke={cols[idx % 4]} strokeWidth={1.5} />);
    }
    if (horiz) { X += st.q * st.b * k; cw = st.r; } else { Y += st.q * st.b * k; ch = st.r; }
    horiz = !horiz; idx++;
    void cw; void ch;
  }
  return (
    <Frame caption={`Hak steeds zo veel mogelijk vierkanten af. Het laatste vierkant heeft zijde ggd(${a}, ${b}) = ${g}.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={Math.max(h, small * k + 8)} role="img" aria-label="Euclides met tegels">{tiles}</svg>
      </div>
      <div className="readout" style={{ fontFamily: 'var(--mono)', display: 'grid', gap: 2 }}>
        {steps.map((s, i) => <span key={i}><b>{s.a}</b> = {s.q} · <b>{s.b}</b> + <span className={s.r === 0 ? '' : 'r'}>{s.r}</span></span>)}
      </div>
      <div className="controls">
        <Slider id="euc-a" label="a" value={a} min={1} max={120} step={1} onChange={setA} show={String(a)} />
        <Slider id="euc-b" label="b" value={b} min={1} max={120} step={1} onChange={setB} show={String(b)} />
      </div>
    </Frame>
  );
}

/** Zeef van Eratosthenes. */
export function Sieve({ max = 120 }: { max?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [p, setP] = useState(1); // huidig priemgetal dat zeeft (1 = nog niet begonnen)
  const [playing, setPlaying] = useState(false);
  const primesUpTo = (lim: number) => { const ps: number[] = []; for (let k = 2; k <= lim; k++) if (ps.every((q) => k % q)) ps.push(k); return ps; };
  const sievers = primesUpTo(Math.floor(Math.sqrt(max)));
  const done = sievers.filter((q) => q <= p);
  const crossed = new Map<number, number>();
  for (const q of done) for (let m = q * q; m <= max; m += q) if (!crossed.has(m)) crossed.set(m, q);
  const next = () => { const nx = sievers.find((q) => q > p); if (nx) setP(nx); else { setP(max); setPlaying(false); } };
  useInterval(next, playing ? (reduceMotion() ? 200 : 1100) : null);
  const cols = w < 420 ? 10 : 12, s = Math.floor((w - 8) / cols);
  const rows = Math.ceil(max / cols);
  const finished = p >= sievers[sievers.length - 1];
  const colorOf = (q: number) => ['var(--blue)', 'var(--ink-3)', 'var(--ink-2)', 'color-mix(in srgb, var(--blue) 50%, var(--ink-3))'][sievers.indexOf(q) % 4];
  return (
    <Frame caption={finished ? `Klaar: alles wat over is, is priem. Je hoeft alleen te zeven met priemgetallen tot √${max} ≈ ${Math.floor(Math.sqrt(max))}.` : 'Elk priemgetal streept zijn veelvouden door, te beginnen bij zijn kwadraat.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={rows * s + 8} role="img" aria-label="Zeef van Eratosthenes">
          {Array.from({ length: max }, (_, i) => {
            const k = i + 1, x = 4 + (i % cols) * s, y = 4 + Math.floor(i / cols) * s;
            const by = crossed.get(k);
            const isPrime = k > 1 && !by && (finished || done.includes(k) || k <= p);
            return (
              <g key={k}>
                <rect x={x + 2} y={y + 2} width={s - 4} height={s - 4} rx={6} fill={isPrime ? 'var(--red)' : by ? 'var(--paper-3)' : 'var(--paper)'} stroke={by ? 'none' : 'var(--line)'} />
                <text x={x + s / 2} y={y + s / 2 + 4} textAnchor="middle" style={{ fontSize: Math.min(14, s / 2.6), fontWeight: 600, fill: isPrime ? '#fff' : by ? 'var(--ink-3)' : 'var(--ink)' }}>{k}</text>
                {by && <line x1={x + 6} y1={y + s - 6} x2={x + s - 6} y2={y + 6} stroke={colorOf(by)} strokeWidth={2} />}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="readout"><span>zeef met: <b>{done.join(', ') || '—'}</b></span><span>priemgetallen ≤ {max}: <b>{finished ? primesUpTo(max).length : '?'}</b></span></div>
      <div className="seg">
        <button onClick={next} disabled={finished}>Volgende priem</button>
        <button onClick={() => setPlaying((v) => !v)} disabled={finished}>{playing ? 'Pauze' : 'Afspelen'}</button>
        <button onClick={() => { setP(1); setPlaying(false); }}>Opnieuw</button>
      </div>
    </Frame>
  );
}

const powmod = (b: number, e: number, m: number) => { let r = 1 % m; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e = Math.floor(e / 2); } return r; };

// ---------- Chinese reststelling ----------

/** Tabel van resten: k staat in rij k mod m en kolom k mod n. */
export function CrtGrid({ m0 = 3, n0 = 4 }: { m0?: number; n0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [m, setM] = useState(m0);
  const [n, setN] = useState(n0);
  const [k, setK] = useState(m0 * n0 - 1);
  const N = m * n, kk = Math.min(k, N - 1), g = gcd(m, n), l = N / g;
  const first = new Map<string, number>();
  for (let j = 0; j <= kk; j++) { const key = `${j % m},${j % n}`; if (!first.has(key)) first.set(key, j); }
  const clash = first.get(`${kk % m},${kk % n}`) !== kk;
  const cell = Math.min(38, Math.floor((w - 40) / n));
  const ox = 34, oy = 26, h = oy + m * cell + 6;
  return (
    <Frame caption={`Elk getal k van 0 tot ${N - 1} krijgt het vakje in rij "rest bij delen door ${m}" en kolom "rest bij delen door ${n}". Schuif k op en zie het getal schuin door de tabel lopen.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Tabel van resten modulo ${m} en ${n}`}>
          <text x={ox - 8} y={oy - 10} textAnchor="end" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{m}\{n}</text>
          {Array.from({ length: n }, (_, c) => <text key={'c' + c} x={ox + (c + 0.5) * cell} y={oy - 8} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--blue)', fontWeight: 700 }}>{c}</text>)}
          {Array.from({ length: m }, (_, r) => <text key={'r' + r} x={ox - 10} y={oy + (r + 0.5) * cell + 4} textAnchor="end" style={{ fontSize: 12, fill: 'var(--red)', fontWeight: 700 }}>{r}</text>)}
          {Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => {
            const v = first.get(`${r},${c}`);
            const cur = r === kk % m && c === kk % n;
            return (
              <g key={r + '-' + c}>
                <rect x={ox + c * cell + 1} y={oy + r * cell + 1} width={cell - 2} height={cell - 2} rx={3} fill={cur ? 'var(--red-fill)' : v === undefined ? 'var(--paper)' : 'var(--paper-3)'} stroke={cur ? 'var(--red)' : 'var(--line)'} strokeWidth={cur ? 2.4 : 1} />
                {v !== undefined && <text x={ox + (c + 0.5) * cell} y={oy + (r + 0.5) * cell + 4} textAnchor="middle" style={{ fontSize: 12, fill: 'var(--ink)', fontWeight: cur ? 700 : 500 }}>{v}</text>}
              </g>
            );
          }))}
        </svg>
      </div>
      <div className="readout">
        <span>{kk} = rest <b className="r">{kk % m}</b> bij delen door {m}, rest <b className="bl">{kk % n}</b> bij delen door {n}</span>
        <span>{clash ? <>botsing: {kk} valt in hetzelfde vakje als <b className="r">{first.get(`${kk % m},${kk % n}`)}</b></> : g === 1 ? <>ggd({m}, {n}) = 1: elk vakje krijgt precies één getal</> : <>ggd({m}, {n}) = {g}: na {l} stappen begint het weer bij 0</>}</span>
      </div>
      <div className="controls">
        <Slider id="crt-k" label="k" value={kk} min={0} max={N - 1} step={1} onChange={setK} show={String(kk)} />
        <Slider id="crt-m" label="eerste deler" value={m} min={2} max={6} step={1} onChange={(v) => { setM(v); setK(v * n - 1); }} show={String(m)} />
        <Slider id="crt-n" label="tweede deler" value={n} min={2} max={8} step={1} onChange={(v) => { setN(v); setK(m * v - 1); }} show={String(n)} />
      </div>
    </Frame>
  );
}

// ---------- Miller–Rabin ----------

const MR_N = [97, 221, 341, 561, 1105];
const mrChain = (n: number, a: number) => {
  let d = n - 1, s = 0;
  while (d % 2 === 0) { d /= 2; s++; }
  const c = [powmod(a, d, n)];
  for (let i = 0; i < s; i++) c.push((c[i] * c[i]) % n);
  return { s, d, c };
};
const mrPasses = (n: number, a: number) => { const { s, c } = mrChain(n, a); return c[0] === 1 || c.slice(0, s).includes(n - 1); };

/** De Miller–Rabin-test: kwadrateer vanaf a^d en kijk of er een vreemde wortel uit 1 opduikt. */
export function MillerRabin({ n0 = 561 }: { n0?: number }) {
  const [n, setN] = useState(n0);
  const [a, setA] = useState(2);
  const { s, d, c } = mrChain(n, a);
  const fermat = c[s] === 1;
  const pass = mrPasses(n, a);
  const bad = c.findIndex((x, i) => i < s && x !== 1 && x !== n - 1 && c[i + 1] === 1);
  const stats = useMemo(() => {
    let f = 0, r = 0;
    for (let b = 2; b <= n - 2; b++) { if (powmod(b, n - 1, n) === 1) f++; if (mrPasses(n, b)) r++; }
    return { f, r, tot: n - 3 };
  }, [n]);
  const prime = stats.r === stats.tot;
  return (
    <Frame caption={`Schrijf n − 1 = 2^s · d met d oneven. Begin bij a^d en kwadrateer steeds. Is n priem, dan is de enige wortel uit 1 die je onderweg tegenkomt 1 zelf of −1 (= n − 1).`}>
      <div className="readout"><span>n − 1 = {n - 1} = 2<sup>{s}</sup> · {d}</span></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', margin: '8px 0', fontFamily: 'var(--mono)', fontSize: 13 }}>
        {c.map((x, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {i > 0 && <span style={{ color: 'var(--ink-3)' }}>→</span>}
            <span style={{ border: `2px solid ${i === bad ? 'var(--red)' : x === 1 || x === n - 1 ? 'var(--blue)' : 'var(--line)'}`, borderRadius: 6, padding: '4px 7px', textAlign: 'center', minWidth: 44 }}>
              <span style={{ display: 'block', fontSize: 11, color: 'var(--ink-3)' }}>{a}<sup>{d * 2 ** i}</sup></span>
              <b style={{ color: i === bad ? 'var(--red)' : 'var(--ink)' }}>{x === n - 1 ? '−1' : x}</b>
            </span>
          </span>
        ))}
      </div>
      <div className="readout">
        <span>{!fermat ? <>a<sup>n−1</sup> ≢ 1: <b className="r">zeker samengesteld</b> (de test van Fermat ziet het al)</> : pass ? <>geen vreemde wortel: <b className="bl">waarschijnlijk priem</b>{prime ? '' : ` (maar ${n} is samengesteld: ${a} is een leugenaar)`}</> : <>{c[bad]}² ≡ 1 terwijl {c[bad]} ≢ ±1: <b className="r">zeker samengesteld</b></>}</span>
        <span>bases a = 2 … {n - 2}: Fermat laat zich door <b>{stats.f}</b> bedriegen, Miller–Rabin door <b>{stats.r}</b>{prime ? ' (n is priem: iedereen zegt terecht "priem")' : ''}</span>
      </div>
      <div className="controls">
        <Seg options={MR_N.map((v) => ({ v, label: String(v) }))} value={n} onChange={(v) => { setN(v); setA(2); }} />
        <Slider id="mr-a" label="basis a" value={a} min={2} max={n - 2} step={1} onChange={setA} show={String(a)} />
      </div>
    </Frame>
  );
}

// ---------- Diffie–Hellman ----------

const DH = [{ p: 23, g: 5 }, { p: 101, g: 2 }, { p: 1019, g: 2 }];

/** Machten van g modulo p springen alle kanten op; daarop rust Diffie–Hellman. */
export function DiffieHellman({ p0 = 23 }: { p0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [p, setP] = useState(p0);
  const { g } = DH.find((x) => x.p === p) ?? DH[0];
  const [a, setA] = useState(p0 > 100 ? Math.round(p0 * 0.37) : 6);
  const [b, setB] = useState(p0 > 100 ? Math.round(p0 * 0.71) : 15);
  const h = 220;
  const sx = scale([0, p - 1], [30, w - 10]), sy = scale([0, p], [h - 22, 10]);
  const pts = useMemo(() => Array.from({ length: p - 1 }, (_, x) => [x, powmod(g, x, p)]), [p, g]);
  const A = powmod(g, a, p), B = powmod(g, b, p), sA = powmod(B, a, p), sB = powmod(A, b, p);
  const r = p < 50 ? 3.5 : p < 200 ? 2.4 : 1.4;
  return (
    <Frame caption={`Elke stip is een macht ${g}ˣ mod ${p}, uitgezet tegen de exponent x. Heen (x → ${g}ˣ) is makkelijk; terug (welke x hoort bij deze hoogte?) moet je zoeken.`}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Machten van ${g} modulo ${p}`}>
          <line className="ax" x1={30} x2={w - 10} y1={h - 22} y2={h - 22} />
          <line className="ax" x1={30} x2={30} y1={10} y2={h - 22} />
          <text x={w - 10} y={h - 6} textAnchor="end" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>exponent x</text>
          <text x={26} y={18} textAnchor="end" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{p}</text>
          {pts.map(([x, y]) => <circle key={x} cx={sx(x)} cy={sy(y)} r={r} fill="var(--ink-2)" />)}
          <circle cx={sx(a)} cy={sy(A)} r={7} fill="none" stroke="var(--blue)" strokeWidth={2.6} />
          <circle cx={sx(b)} cy={sy(B)} r={7} fill="none" stroke="var(--red)" strokeWidth={2.6} />
        </svg>
      </div>
      <div className="readout">
        <span>openbaar: p = {p}, g = {g}</span>
        <span>Alice kiest geheim a = <b className="bl">{a}</b> en stuurt A = {g}<sup>{a}</sup> mod {p} = <b className="bl">{A}</b></span>
        <span>Bob kiest geheim b = <b className="r">{b}</b> en stuurt B = {g}<sup>{b}</sup> mod {p} = <b className="r">{B}</b></span>
        <span>Alice: B<sup>a</sup> mod {p} = <b>{sA}</b> · Bob: A<sup>b</sup> mod {p} = <b>{sB}</b></span>
      </div>
      <div className="controls">
        <Seg options={DH.map((x) => ({ v: x.p, label: `p = ${x.p}` }))} value={p} onChange={(v) => { setP(v); setA((x) => Math.min(x, v - 2)); setB((x) => Math.min(x, v - 2)); }} />
        <Slider id="dh-a" label="geheim van Alice" value={Math.min(a, p - 2)} min={1} max={p - 2} step={1} onChange={setA} show={String(a)} />
        <Slider id="dh-b" label="geheim van Bob" value={Math.min(b, p - 2)} min={1} max={p - 2} step={1} onChange={setB} show={String(b)} />
      </div>
    </Frame>
  );
}

// ---------- elliptische krommen ----------

type Pt = [number, number] | null;
const EC_X0 = -1.324717957244746; // nulpunt van x³ − x + 1
const ecF = (x: number) => x * x * x - x + 1;
const ecAt = (s: number): [number, number] => { const x = EC_X0 + 4 * s * s; return [x, Math.sign(s) * Math.sqrt(Math.max(0, ecF(x)))]; };
const ecAdd = (P: Pt, Q: Pt, a: number, mod?: number): Pt => {
  if (!P) return Q;
  if (!Q) return P;
  const M = (v: number) => (mod ? ((v % mod) + mod) % mod : v);
  const inv = (v: number) => (mod ? powmod(M(v), mod - 2, mod) : 1 / v);
  const eqx = mod ? P[0] === Q[0] : Math.abs(P[0] - Q[0]) < 1e-9;
  const same = eqx && (mod ? P[1] === Q[1] : Math.abs(P[1] - Q[1]) < 1e-9);
  if (eqx && !same) return null;
  if (same && (mod ? P[1] === 0 : Math.abs(P[1]) < 1e-9)) return null;
  const l = same ? M((3 * P[0] * P[0] + a) * inv(2 * P[1])) : M((Q[1] - P[1]) * inv(Q[0] - P[0]));
  const x = M(l * l - P[0] - Q[0]);
  return [x, M(l * (P[0] - x) - P[1])];
};
const EC17: [number, number][] = [];
for (let x = 0; x < 17; x++) for (let y = 0; y < 17; y++) if ((y * y - (x * x * x + 2 * x + 2)) % 17 === 0) EC17.push([x, y]);

/** Punten optellen op een elliptische kromme, over de reële getallen en modulo 17. */
export function EllipticCurve({ mode0 = 'reeel' }: { mode0?: 'reeel' | 'mod' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [mode, setMode] = useState(mode0);
  const [sP, setSP] = useState(Math.sqrt(-EC_X0 / 4));
  const [sQ, setSQ] = useState(Math.sqrt((1 - EC_X0) / 4));
  const [k, setK] = useState(2);
  if (mode === 'mod') {
    const cell = (Math.min(w, 360) - 30) / 17, size = 6 + 17 * cell + 18;
    const X = (x: number) => 24 + (x + 0.5) * cell, Y = (y: number) => 6 + (16.5 - y) * cell;
    const mult: Pt[] = [];
    let R: Pt = null;
    for (let j = 1; j <= k; j++) { R = ecAdd(R, [5, 1], 2, 17); mult.push(R); }
    const label = new Map<string, number>();
    mult.forEach((q, j) => { if (q) label.set(q.join(','), j + 1); });
    return (
      <Frame caption="De kromme y² = x³ + 2x + 2, nu met rekenen modulo 17: alleen de 18 roosterpunten die kloppen, plus het punt in het oneindige O. Schuif k op en zie kP rondspringen.">
        <div ref={ref}>
          <svg className="fig" width={w} height={size} role="img" aria-label={`Veelvouden van P = (5, 1) modulo 17; ${k}P`}>
            {Array.from({ length: 17 }, (_, i) => <g key={i}><text x={X(i)} y={size - 4} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--ink-3)' }}>{i}</text><text x={14} y={Y(i) + 3} textAnchor="middle" style={{ fontSize: 9, fill: 'var(--ink-3)' }}>{i}</text></g>)}
            <rect x={24} y={6} width={17 * cell} height={17 * cell} fill="none" stroke="var(--line)" />
            {EC17.map(([x, y]) => {
              const j = label.get(`${x},${y}`);
              const cur = R && R[0] === x && R[1] === y;
              return <g key={x + '-' + y}>
                <circle cx={X(x)} cy={Y(y)} r={cur ? 7 : 4.5} fill={cur ? 'var(--red)' : j ? 'var(--ink)' : 'var(--paper)'} stroke={x === 5 && y === 1 ? 'var(--blue)' : 'var(--ink)'} strokeWidth={x === 5 && y === 1 ? 2.6 : 1.4} />
                {j && <text x={X(x) + 8} y={Y(y) - 6} style={{ fontSize: 10, fill: cur ? 'var(--red)' : 'var(--ink-2)', fontWeight: 700 }}>{j}</text>}
              </g>;
            })}
          </svg>
        </div>
        <div className="readout"><span>P = (5, 1) · {k}P = <b className="r">{R ? `(${R[0]}, ${R[1]})` : 'O, het punt in het oneindige'}</b></span></div>
        <div className="controls">
          <Seg options={[{ v: 'reeel', label: 'reële getallen' }, { v: 'mod', label: 'modulo 17' }]} value={mode} onChange={setMode} />
          <Slider id="ec-k" label="k" value={k} min={1} max={20} step={1} onChange={setK} show={String(k)} />
        </div>
      </Frame>
    );
  }
  const h = Math.round(Math.min(340, Math.max(260, w * 0.8)));
  const sx = scale([-2, 3.5], [8, w - 8]), sy = scale([-5, 5], [h - 6, 6]);
  const curve = (sgn: number) => Array.from({ length: 161 }, (_, i) => { const [x, y] = ecAt((sgn * i) / 100); return `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`; }).join('');
  const P = ecAt(sP), Q = ecAt(sQ);
  const same = Math.abs(sP - sQ) < 1e-6;
  const S = ecAdd(P, same ? P : Q, -1);
  const T: Pt = S ? [S[0], -S[1]] : null;
  // lijn door P en Q (of raaklijn)
  let line: [number, number, number, number] | null = null;
  if (S) { const l = same ? (3 * P[0] * P[0] - 1) / (2 * P[1]) : (Q[1] - P[1]) / (Q[0] - P[0]); line = [-2, P[1] + l * (-2 - P[0]), 3.5, P[1] + l * (3.5 - P[0])]; }
  else line = [P[0], -5, P[0], 5];
  const dot = (q: [number, number], c: string, lab: string, dx = 8) => <g><circle cx={sx(q[0])} cy={sy(q[1])} r={6} fill={c} /><text x={sx(q[0]) + dx} y={sy(q[1]) - 8} style={{ fontSize: 13, fontWeight: 700, fill: c }}>{lab}</text></g>;
  const c0 = (v: number) => (Math.abs(v) < 1e-6 ? 0 : v);
  const pt = (q: [number, number]) => `(${fmt(c0(q[0]), 2)}, ${fmt(c0(q[1]), 2)})`;
  return (
    <Frame caption="De kromme y² = x³ − x + 1. Trek een lijn door P en Q: die snijdt de kromme in een derde punt. Spiegel dat in de x-as: dat is P + Q.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`P ${pt(P)} plus Q ${pt(Q)} is ${S ? pt(S) : 'O'}`}>
          <line className="ax" x1={sx(-2)} x2={sx(3.5)} y1={sy(0)} y2={sy(0)} />
          <line className="ax" x1={sx(0)} x2={sx(0)} y1={sy(-5)} y2={sy(5)} />
          <path d={curve(1)} className="f2" />
          <path d={curve(-1)} className="f2" />
          <line x1={sx(line[0])} y1={sy(line[1])} x2={sx(line[2])} y2={sy(line[3])} stroke="var(--ink-3)" strokeWidth={1.6} />
          {T && <><circle cx={sx(T[0])} cy={sy(T[1])} r={5} fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.6} /><line x1={sx(T[0])} x2={sx(T[0])} y1={sy(T[1])} y2={sy(S![1])} stroke="var(--ink-3)" strokeDasharray="4 4" /></>}
          {dot(P, 'var(--blue)', same ? 'P = Q' : 'P')}
          {!same && dot(Q, 'var(--blue)', 'Q')}
          {S && dot(S, 'var(--red)', same ? '2P' : 'P + Q', -52)}
        </svg>
      </div>
      <div className="readout">
        <span>P = {pt(P)} · Q = {pt(Q)}</span>
        <span>{S ? <>{same ? '2P' : 'P + Q'} = <b className="r">{pt(S)}</b></> : <>verticale lijn: {same ? '2P' : 'P + Q'} = <b className="r">O</b>, het punt in het oneindige</>}</span>
      </div>
      <div className="controls">
        <Seg options={[{ v: 'reeel', label: 'reële getallen' }, { v: 'mod', label: 'modulo 17' }]} value={mode} onChange={setMode} />
        <Slider id="ec-p" label="P langs de kromme" value={sP} min={-1} max={1} step={0.005} onChange={setSP} show={pt(P)} />
        <Slider id="ec-q" label="Q langs de kromme" value={sQ} min={-1} max={1} step={0.005} onChange={setSQ} show={pt(Q)} />
      </div>
    </Frame>
  );
}
