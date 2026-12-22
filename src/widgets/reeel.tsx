import { useMemo, useRef, useState } from 'react';
import { Axes, Frame, Seg, Slider, fnPath, scale, useDrag, useWidth } from './kit';

// Figuren voor de cursus Reële analyse.

const nl = (v: number, d = 2) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

// ---------- √2 insluiten ----------

const ROOT2 = '141421356237';
/** Zet een heel getal met d decimalen als kommagetal neer, afgekapt op 8 cijfers. */
const dec = (n: number, d: number) => { const s = String(n).padStart(d + 1, '0'), a = s.slice(0, s.length - d), b = s.slice(s.length - d); return d ? `${a},${b.slice(0, 8)}${b.length > 8 ? '…' : ''}` : a; };

/** Zoom steeds tien keer in op de plek waar het kwadraat van onder 2 naar boven 2 springt. */
export function Enclose() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [n, setN] = useState(0);
  const [all, setAll] = useState(false);
  const W = Math.min(w, 440), H = 150, k = Number(ROOT2.slice(0, n + 1)), at = Number(`0.${ROOT2.slice(n + 1)}`);
  const sx = scale([-0.15, 1.15], [6, W - 6]), Y = 74;
  return (
    <Frame caption="Blauw: het kwadraat is kleiner dan 2. Rood: het kwadraat is groter dan 2. Elke stap zoomt tien keer verder in op de overgang.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Getallenlijn tussen ${dec(k, n)} en ${dec(k + 1, n)}`}>
          <path d={`M${sx.r[0]} ${Y}H${sx(at) - 9}`} stroke="var(--blue)" strokeWidth={7} /><path d={`M${sx(at) + 9} ${Y}H${sx.r[1]}`} stroke="var(--red)" strokeWidth={7} />
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${sx(i / 10)} ${Y - (i % 10 ? 9 : 16)}V${Y + (i % 10 ? 9 : 16)}`} stroke="var(--ink)" strokeWidth={i % 10 ? 1.5 : 3} />)}
          <text x={Math.max(sx(0), 4 + dec(k, n).length * 4)} y={Y + 38} textAnchor="middle" fontSize={14} style={{ fontWeight: 700 }}>{dec(k, n)}</text>
          <text x={Math.min(sx(1), W - 4 - dec(k + 1, n).length * 4)} y={Y + 38} textAnchor="middle" fontSize={14} style={{ fontWeight: 700 }}>{dec(k + 1, n)}</text>
          {all ? <circle cx={sx(at)} cy={Y} r={8} fill="var(--ink)" /> : <circle cx={sx(at)} cy={Y} r={8} fill="var(--paper)" stroke="var(--ink)" strokeWidth={2.5} strokeDasharray="4 3" />}
          <text x={sx(at)} y={Y - 26} textAnchor="middle" fontSize={14} style={{ fontWeight: 700 }}>{all ? '√2' : 'gat'}</text>
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>{dec(k, n)}² = <b className="bl">{dec(k * k, 2 * n)}</b></span><span>{dec(k + 1, n)}² = <b className="r">{dec((k + 1) * (k + 1), 2 * n)}</b></span></div>
      <div className="controls"><Slider id="ins-n" label="cijfers achter de komma" value={n} min={0} max={7} step={1} onChange={setN} show={`${n}`} /></div>
      <Seg options={[{ v: 0, label: 'Alleen breuken' }, { v: 1, label: 'Alle reële getallen' }]} value={all ? 1 : 0} onChange={(v) => setAll(v === 1)} />
    </Frame>
  );
}

// ---------- kleinste bovengrens ----------

const SETS = {
  klimt: { label: '1 − 1/n', sup: 1, pts: Array.from({ length: 80 }, (_, i) => i / (i + 1)), wit: (b: number) => { const n = b < 0 ? 1 : Math.floor(1 / (1 - b)) + 1; return `${n - 1}/${n}`; } },
  daalt: { label: '1/n', sup: 1, pts: Array.from({ length: 80 }, (_, i) => 1 / (i + 1)), wit: () => '1' },
  wortel: { label: 'kwadraat kleiner dan 2', sup: Math.SQRT2, pts: null, wit: (b: number) => nl((b + Math.SQRT2) / 2, 4) },
};
type SetKey = keyof typeof SETS;

/** Schuif een bovengrens zo ver mogelijk naar links. */
export function Supremum({ s0 = 'klimt' }: { s0?: SetKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const [key, setKey] = useState<SetKey>(s0);
  const [b, setB] = useState(1.7);
  const S = SETS[key], W = Math.min(w, 440), H = 120, Y = 74, sx = scale([0, 2], [14, W - 14]);
  const put = (v: number) => setB(Math.round(clamp(v, 0.2, 2) * 100) / 100);
  const drag = useDrag(svg, (x) => put(sx.inv(x)));
  const yes = b >= S.sup - 1e-9, best = Math.abs(b - S.sup) < 1e-9;
  return (
    <Frame caption="De rode streep is jouw grens. Hij is een bovengrens als geen enkel punt van de verzameling er rechts van ligt. Schuif hem zo ver mogelijk naar links.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg ref={svg} className="fig" width={W} height={H} role="img" aria-label={`Verzameling ${S.label} met grens ${nl(b)}`}>
          <path d={`M${sx(0)} ${Y}H${sx(2)}`} stroke="var(--ink-3)" strokeWidth={2} />
          {[0, 0.5, 1, 1.5, 2].map((v) => <g key={v}><path d={`M${sx(v)} ${Y - 7}V${Y + 7}`} stroke="var(--ink-3)" strokeWidth={2} /><text x={sx(v)} y={Y + 26} textAnchor="middle" fontSize={13}>{nl(v, v % 1 ? 1 : 0)}</text></g>)}
          {S.pts ? S.pts.map((v, i) => <circle key={i} cx={sx(v)} cy={Y} r={5} fill={v > b + 1e-9 ? 'var(--red)' : 'var(--blue)'} />) : <><path d={`M${sx(0)} ${Y}H${sx(Math.min(b, S.sup))}`} stroke="var(--blue)" strokeWidth={9} />{b < S.sup && <path d={`M${sx(b)} ${Y}H${sx(S.sup)}`} stroke="var(--red)" strokeWidth={9} />}</>}
          <path d={`M${sx(b)} 16V${Y + 12}`} stroke="var(--red)" strokeWidth={3.5} />
          <circle cx={sx(b)} cy={18} r={9} className="handle r" /><circle cx={sx(b)} cy={18} r={24} className="hit" {...drag('b')} />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>grens <b className="r">{nl(b)}</b></span><span>{!yes ? <>geen bovengrens: <b>{S.wit(b)}</b> is groter</> : best ? <b className="bl">de kleinste bovengrens</b> : <>wel een bovengrens, maar <b>het kan lager</b></>}</span></div>
      <div className="controls"><Slider id="sup-b" label="jouw grens" value={b} min={0.2} max={2} step={0.01} onChange={put} show={nl(b)} /></div>
      <Seg options={(Object.keys(SETS) as SetKey[]).map((v) => ({ v, label: SETS[v].label }))} value={key} onChange={setKey} />
    </Frame>
  );
}

// ---------- rijen en epsilon ----------

const SEQS = {
  een: { label: '1/n', L: 0, f: (n: number) => 1 / n },
  slinger: { label: 'om en om ± 1/n', L: 0, f: (n: number) => (n % 2 ? -1 : 1) / n },
  bijna: { label: 'n/(n + 1)', L: 1, f: (n: number) => n / (n + 1) },
  traag: { label: '1/√n', L: 0, f: (n: number) => 1 / Math.sqrt(n) },
  springt: { label: 'om en om 1 en −1', L: 1, f: (n: number) => (n % 2 ? -1 : 1) },
};
type SeqKey = keyof typeof SEQS;
const LAST = 20001;

/** Een rij met een band rond een kandidaat-limiet: vanaf welke n blijft alles binnen? */
export function EpsilonBand({ s0 = 'slinger' }: { s0?: SeqKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState<SeqKey>(s0);
  const [eps, setEps] = useState(0.2);
  const [L, setL] = useState(SEQS[s0].L);
  const { f } = SEQS[key], X = 40, W = Math.min(w, 460), H = 240, sx = scale([0, X + 1], [28, W - 6]), sy = scale([-1.25, 1.45], [H - 20, 8]);
  const N = useMemo(() => { let last = 0; for (let n = 1; n <= LAST; n++) if (Math.abs(f(n) - L) >= eps - 1e-12) last = n; return last >= LAST - 1 ? null : last + 1; }, [f, L, eps]);
  return (
    <Frame caption="De gekleurde band is de marge ε rond de gekozen limiet L. Rode punten vallen erbuiten. Vanaf N mag er geen enkel rood punt meer komen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Rij ${SEQS[key].label} met marge ${nl(eps)}`}>
          <Axes sx={sx} sy={sy} xStep={10} yStep={1} />
          <rect x={sx(0)} y={sy(L + eps)} width={sx(X + 1) - sx(0)} height={Math.abs(sy(L + eps) - sy(L - eps))} fill="color-mix(in srgb, var(--blue) 18%, transparent)" />
          <path d={`M${sx(0)} ${sy(L)}H${sx(X + 1)}`} stroke="var(--blue)" strokeWidth={2} strokeDasharray="6 4" />
          {N !== null && N <= X && <path d={`M${sx(N - 0.5)} 8V${H - 20}`} stroke="var(--ink)" strokeWidth={2} strokeDasharray="3 4" />}
          {Array.from({ length: X }, (_, i) => i + 1).map((n) => <circle key={n} cx={sx(n)} cy={sy(f(n))} r={4} fill={Math.abs(f(n) - L) >= eps - 1e-12 ? 'var(--red)' : 'var(--blue)'} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>marge ε = <b className="bl">{nl(eps)}</b></span><span>{N === null ? <b className="r">er blijven rode punten komen: geen N</b> : <>vanaf N = <b className="r">{N}</b> alles binnen{N > X && ' (buiten beeld)'}</>}</span></div>
      <div className="controls"><Slider id="eps-e" label="marge ε" value={eps} min={0.02} max={1} step={0.01} onChange={setEps} show={nl(eps)} /><Slider id="eps-l" label="kandidaat L" value={L} min={-1} max={1.2} step={0.05} onChange={setL} show={nl(L)} /></div>
      <Seg options={(Object.keys(SEQS) as SeqKey[]).map((v) => ({ v, label: SEQS[v].label }))} value={key} onChange={(v) => { setKey(v); setL(SEQS[v].L); }} />
    </Frame>
  );
}

// ---------- epsilon en delta ----------

const FNS = {
  kwadraat: { label: 'x²', a: 1, f: (x: number) => x * x },
  sprong: { label: 'Een sprong', a: 1, f: (x: number) => (x < 1 ? 0.6 : 1.4) },
  golf: { label: 'sin(1/x)', a: 0, f: (x: number) => (x === 0 ? 0 : Math.sin(1 / x)) },
  gedempt: { label: 'x · sin(1/x)', a: 0, f: (x: number) => (x === 0 ? 0 : x * Math.sin(1 / x)) },
};
type FnKey = keyof typeof FNS;
const fits = (k: FnKey, e: number, d: number) => { const { f, a } = FNS[k], y = f(a); for (let i = 1; i < 1500; i++) { const t = (d * i) / 1500; if (Math.abs(f(a + t) - y) >= e || Math.abs(f(a - t) - y) >= e) return false; } return true; };

/** Past de grafiek binnen het kader van hoogte 2ε en breedte 2δ? */
export function EpsilonDelta({ f0 = 'kwadraat' }: { f0?: FnKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState<FnKey>(f0);
  const [e, setE] = useState(0.5);
  const [d, setD] = useState(0.6);
  const [msg, setMsg] = useState('');
  const { f, a } = FNS[key], y = f(a), W = Math.min(w, 420), H = Math.round(W * 0.68), sx = scale([a - 1, a + 1], [30, W - 6]), sy = scale([y - 1.25, y + 1.25], [H - 20, 8]);
  const ok = fits(key, e, d);
  const seg = useMemo(() => { let all = '', out = ''; const n = 1600; let penA = false, penO = false; for (let i = 0; i <= n; i++) { const x = a - 1 + (2 * i) / n, v = f(x), p = `${sx(x).toFixed(1)} ${sy(v).toFixed(1)}`, jump = key === 'sprong' && Math.abs(x - 1) < 1e-9; if (jump) { penA = false; penO = false; } if (Math.abs(v - y) > 1.25) { penA = false; penO = false; continue; } all += `${penA ? 'L' : 'M'}${p}`; penA = true; if (Math.abs(x - a) < d && Math.abs(v - y) >= e) { out += `${penO ? 'L' : 'M'}${p}`; penO = true; } else penO = false; } return { all, out }; }, [a, d, e, f, key, sx, sy, y]);
  const find = () => { for (let k = 100; k >= 1; k--) if (fits(key, e, k / 100)) { setD(k / 100); setMsg(''); return; } setD(0.01); setMsg('geen enkele δ past'); };
  return (
    <Frame caption="Iemand kiest de hoogte van het kader (ε). Jij kiest de breedte (δ). De grafiek mag alleen via de zijkanten naar buiten, niet via de boven- of onderkant.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Kader rond ${FNS[key].label}`}>
          <Axes sx={sx} sy={sy} xStep={0.5} yStep={0.5} />
          <rect x={sx(a - d)} y={sy(y + e)} width={sx(a + d) - sx(a - d)} height={sy(y - e) - sy(y + e)} fill={`color-mix(in srgb, var(${ok ? '--blue' : '--red'}) 16%, transparent)`} stroke={ok ? 'var(--blue)' : 'var(--red)'} strokeWidth={2} />
          <path d={seg.all} fill="none" stroke="var(--ink-2)" strokeWidth={2.2} /><path d={seg.out} fill="none" stroke="var(--red)" strokeWidth={4} strokeLinecap="round" />
          <circle cx={sx(a)} cy={sy(y)} r={6} fill="var(--ink)" />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>ε = <b>{nl(e)}</b></span><span>δ = <b>{nl(d)}</b></span><span><b className={ok ? 'bl' : 'r'}>{ok ? 'past' : 'steekt boven of onder uit'}</b></span>{msg && !ok && <span><b className="r">{msg}</b></span>}</div>
      <div className="controls"><Slider id="ed-e" label="hoogte ε (de eis)" value={e} min={0.05} max={1.1} step={0.01} onChange={(v) => { setE(v); setMsg(''); }} show={nl(e)} /><Slider id="ed-d" label="breedte δ (jouw antwoord)" value={d} min={0.01} max={1} step={0.01} onChange={(v) => { setD(v); setMsg(''); }} show={nl(d)} /></div>
      <div className="seg"><button onClick={find}>Zoek de grootste δ</button></div>
      <Seg options={(Object.keys(FNS) as FnKey[]).map((v) => ({ v, label: FNS[v].label }))} value={key} onChange={(v) => { setKey(v); setMsg(''); }} />
    </Frame>
  );
}

// ---------- halveren ----------

const cubic = (x: number) => x * x * x - x - 1;

/** Halveer steeds het stuk waarin het teken wisselt. */
export function Bisect() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [hist, setHist] = useState<[number, number][]>([[1, 2]]);
  const [a, b] = hist[hist.length - 1], W = Math.min(w, 440), H = 200, B = 96, sx = scale([0.94, 2.06], [28, W - 8]), sy = scale([-1.6, 5.4], [H - 18, 8]), rows = hist.slice(-7);
  const next = () => setHist((h) => { const [p, q] = h[h.length - 1], m = (p + q) / 2; return [...h, cubic(m) < 0 ? [m, q] : [p, m]]; });
  return (
    <Frame caption="Links van het stuk zit de grafiek onder nul, rechts erboven. Kijk in het midden, en houd de helft waar het teken wisselt. De balken zijn de laatste stukken.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H + B} role="img" aria-label={`Nulpunt tussen ${nl(a, 6)} en ${nl(b, 6)}`}>
          <Axes sx={sx} sy={sy} xStep={0.5} yStep={2} />
          <rect x={sx(a)} y={8} width={Math.max(2, sx(b) - sx(a))} height={H - 26} fill="color-mix(in srgb, var(--blue) 20%, transparent)" />
          <path d={fnPath(cubic, sx, sy, 160)} fill="none" stroke="var(--ink-2)" strokeWidth={3} />
          <circle cx={sx(a)} cy={sy(cubic(a))} r={6} fill="var(--blue)" /><circle cx={sx(b)} cy={sy(cubic(b))} r={6} fill="var(--red)" />
          {rows.map(([p, q], i) => <rect key={hist.length - rows.length + i} x={sx(p)} y={H + 6 + i * 12} width={Math.max(3, sx(q) - sx(p))} height={8} rx={2} fill={i === rows.length - 1 ? 'var(--red)' : 'var(--ink-3)'} />)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>tussen <b className="bl">{nl(a, 6)}</b> en <b className="r">{nl(b, 6)}</b></span><span>stap <b>{hist.length - 1}</b></span><span>breedte <b>1/{Math.round(1 / (b - a)).toLocaleString('nl-NL')}</b></span></div>
      <div className="seg"><button disabled={hist.length > 20} onClick={next}>Halveer</button><button onClick={() => setHist([[1, 2]])}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- uniforme convergentie ----------

const FAMS = {
  macht: { label: 'xⁿ', max: 40, y: [-0.35, 1.25] as [number, number], f: (n: number) => (x: number) => x ** n, sup: () => 1, area: (n: number) => 1 / (n + 1), jump: true },
  golfje: { label: 'golven die krimpen', max: 40, y: [-1.2, 1.2] as [number, number], f: (n: number) => (x: number) => Math.sin(2 * Math.PI * n * x) / n, sup: (n: number) => 1 / n, area: () => 0, jump: false },
  bult: { label: 'smalle bult', max: 12, y: [-1, 12.5] as [number, number], f: (n: number) => (x: number) => Math.max(0, n * (1 - Math.abs(n * x - 1))), sup: (n: number) => n, area: () => 1, jump: false },
};
type FamKey = keyof typeof FAMS;

/** Een rij functies met een band rond de limiet. */
export function UniformBand({ f0 = 'macht' }: { f0?: FamKey }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState<FamKey>(f0);
  const [n0, setN] = useState(3);
  const F = FAMS[key], n = Math.min(n0, F.max), W = Math.min(w, 440), H = 230, sx = scale([0, 1], [40, W - 10]), sy = scale(F.y, [H - 20, 8]), eps = 0.2, g = F.f(n);
  const N = Math.max(1200, n * 60), d = Array.from({ length: N + 1 }, (_, i) => `${i ? 'L' : 'M'}${sx(i / N).toFixed(1)} ${sy(g(i / N)).toFixed(1)}`).join('');
  const inside = F.sup(n) < eps;
  return (
    <Frame caption="Blauw is de limietfunctie, met een band van 0,2 erboven en eronder. Bij uniforme convergentie past de hele rode grafiek vanaf een zekere n in de band.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${F.label} met n = ${n}`}>
          <Axes sx={sx} sy={sy} xStep={0.5} yStep={key === 'bult' ? 4 : 0.5} />
          <rect x={sx(0)} y={sy(eps)} width={sx(1) - sx(0)} height={Math.max(2, sy(-eps) - sy(eps))} fill="color-mix(in srgb, var(--blue) 20%, transparent)" />
          <path d={`M${sx(0)} ${sy(0)}H${sx(1)}`} stroke="var(--blue)" strokeWidth={3} />
          <path d={d} fill="none" stroke="var(--red)" strokeWidth={2.8} strokeLinejoin="round" />
          {F.jump && <><circle cx={sx(1)} cy={sy(0)} r={5} fill="var(--paper)" stroke="var(--blue)" strokeWidth={2.5} /><circle cx={sx(1)} cy={sy(1)} r={5.5} fill="var(--blue)" /></>}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>grootste afstand <b className="r">{nl(F.sup(n))}</b></span><span>oppervlakte <b>{nl(F.area(n))}</b>, bij de limiet <b className="bl">0</b></span><span><b className={inside ? 'bl' : 'r'}>{inside ? 'past in de band' : 'past niet in de band'}</b></span></div>
      <div className="controls"><Slider id="uni-n" label="n" value={n} min={1} max={F.max} step={1} onChange={setN} show={`${n}`} /></div>
      <Seg options={(Object.keys(FAMS) as FamKey[]).map((v) => ({ v, label: FAMS[v].label }))} value={key} onChange={setKey} />
    </Frame>
  );
}

// ---------- popcorn ----------

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const CORN: [number, number][] = [];
for (let q = 2; q <= 60; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1) CORN.push([p, q]);

/** De functie van Thomae: hoogte 1/q bij elke breuk p/q. */
export function Popcorn() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [e, setE] = useState(0.15);
  const W = Math.min(w, 460), H = 250, sx = scale([0, 1], [30, W - 8]), sy = scale([0, 0.56], [H - 20, 6]), up = CORN.filter(([, q]) => 1 / q >= e - 1e-12);
  return (
    <Frame caption="Boven elke breuk p/q staat een punt op hoogte 1/q. Bij alle andere getallen is de functie 0. Rood: de punten op of boven de lijn.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Popcornfunctie met lijn op ${nl(e)}`}>
          <Axes sx={sx} sy={sy} xStep={0.5} yStep={0.1} grid={false} />
          {CORN.map(([p, q]) => { const hot = 1 / q >= e - 1e-12; return <circle key={`${p}/${q}`} cx={sx(p / q)} cy={sy(1 / q)} r={hot ? 4 : 1.8} fill={hot ? 'var(--red)' : 'var(--blue)'} />; })}
          <path d={`M${sx(0)} ${sy(e)}H${sx(1)}`} stroke="var(--ink)" strokeWidth={2} strokeDasharray="6 4" />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>lijn op <b>{nl(e)}</b></span><span>punten op of boven de lijn <b className="r">{up.length}</b></span><span>{up.length <= 9 && up.length > 0 && <b>{up.map(([p, q]) => `${p}/${q}`).join(', ')}</b>}</span></div>
      <div className="controls"><Slider id="pop-e" label="hoogte van de lijn" value={e} min={0.03} max={0.55} step={0.01} onChange={setE} show={nl(e)} /></div>
    </Frame>
  );
}

// ---------- monsters onder de loep ----------

const cantor = (x: number) => { if (x <= 0) return 0; if (x >= 1) return 1; let y = 0, p = 0.5; for (let i = 0; i < 40; i++) { x *= 3; const d = Math.min(2, Math.floor(x)); x -= d; if (d === 1) return y + p; if (d === 2) y += p; p /= 2; } return y; };
const MON = { glad: { label: 'Gewone kromme', c: 0.3 }, weier: { label: 'Weierstrass', c: 0.3 }, trap: { label: 'Duivelstrap', c: 0 } };
type MonKey = keyof typeof MON;

/** Zoom in op een gladde kromme, op de functie van Weierstrass of op de duivelstrap. */
export function Monster({ m0 = 'weier', k0 = 20 }: { m0?: MonKey; k0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [key, setKey] = useState<MonKey>(m0);
  const [z, setZ] = useState(0);
  const [k, setK] = useState(k0);
  const f = (x: number) => { if (key === 'glad') return x * x; if (key === 'trap') return cantor(x); let s = 0; for (let i = 0; i < k; i++) s += 0.5 ** i * Math.cos(3 ** i * Math.PI * x); return s; };
  const { c } = MON[key], s = 3 ** -z, l = c * (1 - s), r = c + (1 - c) * s, W = Math.min(w, 460), H = 230, n = 900;
  const ys = Array.from({ length: n + 1 }, (_, i) => f(l + ((r - l) * i) / n)), lo = Math.min(...ys), hi = Math.max(...ys), pad = (hi - lo) * 0.06 || 1;
  const sx = scale([0, n], [8, W - 8]), sy = scale([lo - pad, hi + pad], [H - 8, 8]), slope = (ys[n] - ys[0]) / (r - l);
  return (
    <Frame caption="Schuif de zoom omhoog: elke stap vergroot drie keer. De hoogte wordt steeds passend gemaakt. De stippellijn verbindt de twee uiteinden.">
      <div ref={ref} style={{ display: 'grid', placeItems: 'center' }}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${MON[key].label}, ${3 ** z} keer vergroot`}>
          <rect x={1} y={1} width={W - 2} height={H - 2} rx={8} fill="none" stroke="var(--line)" strokeWidth={2} />
          <path d={`M${sx(0)} ${sy(ys[0])}L${sx(n)} ${sy(ys[n])}`} stroke="var(--red)" strokeWidth={2} strokeDasharray="5 5" />
          <path d={ys.map((y, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(y).toFixed(1)}`).join('')} fill="none" stroke="var(--blue)" strokeWidth={2} strokeLinejoin="round" />
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>vergroting <b>{(3 ** z).toLocaleString('nl-NL')}×</b></span><span>helling van links naar rechts <b className="r">{nl(slope, Math.abs(slope) < 10 ? 2 : 1)}</b></span></div>
      <div className="controls"><Slider id="mon-z" label="zoom" value={z} min={0} max={8} step={1} onChange={setZ} show={`${(3 ** z).toLocaleString('nl-NL')}×`} />{key === 'weier' && <Slider id="mon-k" label="aantal golven" value={k} min={1} max={20} step={1} onChange={setK} show={`${k}`} />}</div>
      <Seg options={(Object.keys(MON) as MonKey[]).map((v) => ({ v, label: MON[v].label }))} value={key} onChange={(v) => { setKey(v); setZ(0); }} />
    </Frame>
  );
}
