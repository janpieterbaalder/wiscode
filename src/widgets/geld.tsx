import { useMemo, useState } from 'react';
import { Frame, Seg, Slider, useWidth } from './kit';

// Figuren voor de cursus Rekenen met geld en groei.

/** Getal met komma, zonder overbodige nullen achteraan. */
const nl = (v: number, d = 2) => String(+v.toFixed(d)).replace('.', ',').replace('-', '−');
/** Bedrag in euro's met punt voor duizendtallen en komma voor centen. */
const euro = (v: number, cents = false) => {
  const s = Math.abs(v).toFixed(cents ? 2 : 0).split('.');
  const int = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (v < 0 ? '−' : '') + '€' + int + (cents ? ',' + s[1] : '');
};

// ---------- procenten erbij en eraf ----------

/** Eerst een percentage erbij, dan een percentage eraf (of andersom): drie staven. */
export function UpDown({ up0 = 20, down0 = 20, start = 100 }: { up0?: number; down0?: number; start?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [up, setUp] = useState(up0);
  const [down, setDown] = useState(down0);
  const [first, setFirst] = useState<'op' | 'af'>('op');
  const fu = 1 + up / 100, fd = 1 - down / 100;
  const mid = start * (first === 'op' ? fu : fd);
  const end = start * fu * fd;
  const vals = [start, mid, end];
  const labels = ['begin', first === 'op' ? `+${up}%` : `−${down}%`, first === 'op' ? `−${down}%` : `+${up}%`];
  const h = 200, top = 26, base = h - 26;
  const max = Math.max(start * 2, ...vals);
  const bw = Math.min(70, (w - 40) / 4);
  const gap = (w - 3 * bw) / 4;
  const y = (v: number) => base - ((base - top) * v) / max;
  const change = (fu * fd - 1) * 100;
  return (
    <Frame caption="Het tweede percentage gaat over het nieuwe bedrag, niet over het begin. Daarom komen erbij en eraf niet op nul uit.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Van ${start} naar ${nl(mid)} naar ${nl(end)}`}>
          <line x1={8} x2={w - 8} y1={y(start)} y2={y(start)} stroke="var(--ink-3)" strokeDasharray="4 4" />
          {vals.map((v, i) => {
            const x = gap + i * (bw + gap);
            const col = i === 0 ? 'var(--ink-3)' : v >= start ? 'var(--blue)' : 'var(--red)';
            return (
              <g key={i}>
                <rect x={x} y={y(v)} width={bw} height={base - y(v)} rx={4} fill={i === 0 ? 'var(--paper-3)' : v >= start ? 'var(--blue-soft)' : 'var(--red-soft)'} stroke={col} strokeWidth={1.5} />
                <text x={x + bw / 2} y={y(v) - 7} textAnchor="middle" style={{ fontWeight: 700, fill: 'var(--ink)' }}>{nl(v)}</text>
                <text x={x + bw / 2} y={base + 17} textAnchor="middle" style={{ fontWeight: 700, fill: col }}>{labels[i]}</text>
              </g>
            );
          })}
          <line x1={8} x2={w - 8} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
        </svg>
      </div>
      <div className="readout">
        <span><b>× {nl(fu, 3)}</b> en <b>× {nl(fd, 3)}</b></span>
        <span>samen × <b className={change < 0 ? 'r' : 'bl'}>{nl(fu * fd, 4)}</b>: {change >= 0 ? '+' : '−'}{nl(Math.abs(change))}%</span>
      </div>
      <Seg options={[{ v: 'op' as const, label: 'eerst erbij' }, { v: 'af' as const, label: 'eerst eraf' }]} value={first} onChange={setFirst} />
      <div className="controls">
        <Slider id="ud-u" label="erbij" value={up} min={0} max={100} step={5} onChange={setUp} show={`${up}%`} />
        <Slider id="ud-d" label="eraf" value={down} min={0} max={90} step={5} onChange={setDown} show={`${down}%`} />
      </div>
    </Frame>
  );
}

// ---------- rente op rente ----------

/** Een bedrag per jaar: inleg, gewone rente en de extra rente-op-rente. Of, bij koopkracht, wat €100 nog waard is. */
export function Interest({ amount = 1000, rate0 = 5, years0 = 30, mode = 'groei', compare = true }: { amount?: number; rate0?: number; years0?: number; mode?: 'groei' | 'koopkracht'; compare?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [r, setR] = useState(rate0);
  const [n, setN] = useState(years0);
  const f = 1 + r / 100;
  const vals = Array.from({ length: n + 1 }, (_, t) => (mode === 'groei' ? amount * f ** t : amount / f ** t));
  const h = 220, top = 22, base = h - 24, left = 8;
  const max = mode === 'groei' ? vals[n] : amount;
  const bw = (w - left * 2) / (n + 1);
  const y = (v: number) => base - ((base - top) * v) / max;
  const last = vals[n];
  const simple = amount * (1 + (r / 100) * n);
  return (
    <Frame caption={mode === 'groei' ? (compare ? 'Grijs: je inleg. Blauw: de rente over je inleg. Rood: rente over eerder verdiende rente — dat stuk groeit steeds harder.' : 'Elk jaar keer dezelfde groeifactor.') : 'Wat een bedrag van vandaag na een aantal jaren nog kan kopen, als de prijzen elk jaar met dit percentage stijgen.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={mode === 'groei' ? `Na ${n} jaar ${euro(last)}` : `Na ${n} jaar nog ${euro(last)} waard`}>
          {vals.map((v, t) => {
            const x = left + t * bw;
            const bwi = Math.max(1, bw - (bw > 6 ? 2 : 0.5));
            if (mode === 'koopkracht') return <rect key={t} x={x} y={y(v)} width={bwi} height={base - y(v)} fill={t === n ? 'var(--red)' : 'var(--red-soft)'} />;
            const s = amount * (1 + (r / 100) * t);
            return (
              <g key={t}>
                <rect x={x} y={y(amount)} width={bwi} height={base - y(amount)} fill="var(--ink-3)" opacity={0.45} />
                {compare ? <>
                  <rect x={x} y={y(s)} width={bwi} height={y(amount) - y(s)} fill="var(--blue)" opacity={0.75} />
                  <rect x={x} y={y(v)} width={bwi} height={Math.max(0, y(s) - y(v))} fill="var(--red)" />
                </> : <rect x={x} y={y(v)} width={bwi} height={y(amount) - y(v)} fill="var(--blue)" opacity={0.75} />}
              </g>
            );
          })}
          <line x1={left} x2={w - left} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
          <text x={left} y={base + 17}>nu</text>
          <text x={w - left} y={base + 17} textAnchor="end">na {n} jaar</text>
        </svg>
      </div>
      <div className="readout">
        {mode === 'groei' ? <>
          <span>na {n} jaar: <b className="r">{euro(last, true)}</b></span>
          {compare && <span>zonder rente op rente: <b className="bl">{euro(simple, true)}</b></span>}
        </> : <span>{euro(amount)} van nu is na {n} jaar nog <b className="r">{euro(last, true)}</b> waard</span>}
      </div>
      <div className="controls">
        <Slider id="in-r" label={mode === 'groei' ? 'rente per jaar' : 'inflatie per jaar'} value={r} min={0} max={12} step={0.5} onChange={setR} show={`${nl(r, 1)}%`} />
        <Slider id="in-n" label="jaren" value={n} min={1} max={50} step={1} onChange={setN} show={String(n)} />
      </div>
    </Frame>
  );
}

// ---------- lenen en aflossen ----------

/** Per jaar: hoeveel van wat je betaalt is rente en hoeveel aflossing. Annuïtair of lineair. */
export function Annuity({ loan = 200000, rate0 = 4, years0 = 30, kind0 = 'annuiteit' }: { loan?: number; rate0?: number; years0?: number; kind0?: 'annuiteit' | 'lineair' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [r, setR] = useState(rate0);
  const [n, setN] = useState(years0);
  const [kind, setKind] = useState(kind0);
  const sim = useMemo(() => {
    const m = r / 100 / 12, N = n * 12;
    const M = m === 0 ? loan / N : (loan * m) / (1 - (1 + m) ** -N);
    let debt = loan;
    const years: { rente: number; aflos: number }[] = [];
    let first = { rente: 0, aflos: 0 };
    for (let k = 0; k < N; k++) {
      const rente = debt * m;
      const aflos = kind === 'annuiteit' ? M - rente : loan / N;
      if (k === 0) first = { rente, aflos };
      debt -= aflos;
      if (k % 12 === 0) years.push({ rente: 0, aflos: 0 });
      years[years.length - 1].rente += rente;
      years[years.length - 1].aflos += aflos;
    }
    const totRente = years.reduce((s, y) => s + y.rente, 0);
    return { years, first, totRente };
  }, [loan, r, n, kind]);
  const h = 210, top = 16, base = h - 24, left = 8;
  const max = Math.max(...sim.years.map((y) => y.rente + y.aflos));
  const bw = (w - 2 * left) / n;
  const y = (v: number) => base - ((base - top) * v) / max;
  return (
    <Frame caption="Elke staaf is één jaar. Rood: rente. Blauw: aflossing. Rente betaal je over wat je nog schuldig bent.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Lening van ${euro(loan)}, ${kind}`}>
          {sim.years.map((yr, i) => {
            const x = left + i * bw, bwi = Math.max(1, bw - 2);
            return (
              <g key={i}>
                <rect x={x} y={y(yr.aflos)} width={bwi} height={base - y(yr.aflos)} fill="var(--blue)" opacity={0.8} />
                <rect x={x} y={y(yr.aflos + yr.rente)} width={bwi} height={y(yr.aflos) - y(yr.aflos + yr.rente)} fill="var(--red)" />
              </g>
            );
          })}
          <line x1={left} x2={w - left} y1={base} y2={base} stroke="var(--ink)" strokeWidth={1.5} />
          <text x={left} y={base + 17}>jaar 1</text>
          <text x={w - left} y={base + 17} textAnchor="end">jaar {n}</text>
        </svg>
      </div>
      <div className="readout">
        <span>eerste maand: <b>{euro(sim.first.rente + sim.first.aflos, true)}</b> = <b className="r">{euro(sim.first.rente, true)}</b> rente + <b className="bl">{euro(sim.first.aflos, true)}</b> aflossing</span>
        <span>totale rente: <b className="r">{euro(sim.totRente)}</b></span>
      </div>
      <Seg options={[{ v: 'annuiteit' as const, label: 'annuïtair' }, { v: 'lineair' as const, label: 'lineair' }]} value={kind} onChange={setKind} />
      <div className="controls">
        <Slider id="an-r" label="rente per jaar" value={r} min={0} max={8} step={0.1} onChange={setR} show={`${nl(r, 1)}%`} />
        <Slider id="an-n" label="looptijd" value={n} min={5} max={30} step={1} onChange={setN} show={`${n} jaar`} />
      </div>
    </Frame>
  );
}

// ---------- spreiden ----------

function mulberry(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Een munt per jaar: kop ×1,5, munt ×0,6. Duizenden spelers: het gemiddelde stijgt, maar de meesten verliezen — tenzij ze spreiden. */
export function Coins({ coins0 = 1, years0 = 20, choose = true }: { coins0?: 1 | 10; years0?: number; choose?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [coins, setCoins] = useState<1 | 10>(coins0);
  const [n, setN] = useState(years0);
  const [seed, setSeed] = useState(7);
  const stats = useMemo(() => {
    const rnd = mulberry(seed * 1000 + coins);
    const N = 10000;
    const out = new Float64Array(N);
    for (let p = 0; p < N; p++) {
      let v = 100;
      for (let t = 0; t < n; t++) {
        let f = 0;
        for (let c = 0; c < coins; c++) f += rnd() < 0.5 ? 1.5 : 0.6;
        v *= f / coins;
      }
      out[p] = v;
    }
    const shown = Array.from(out.slice(0, 100));
    const sorted = Array.from(out).sort((a, b) => a - b);
    const mean = sorted.reduce((s, v) => s + v, 0) / N;
    const loss = sorted.filter((v) => v < 100).length / N;
    return { shown, mean, median: sorted[N / 2], loss };
  }, [coins, n, seed]);
  const cols = 10, size = Math.min(26, (w - 20) / cols);
  const gx = (w - cols * size) / 2;
  return (
    <Frame caption="Elk bolletje is een speler die met €100 begon. Blauw: meer dan €100. Rood: minder. De cijfers gaan over 10.000 spelers.">
      <div ref={ref}>
        <svg className="fig" width={w} height={cols * size + 8} role="img" aria-label={`${Math.round(stats.loss * 100)} procent van de spelers staat op verlies`}>
          {stats.shown.map((v, i) => (
            <circle key={i} cx={gx + (i % cols) * size + size / 2} cy={4 + Math.floor(i / cols) * size + size / 2} r={size * 0.38} fill={v >= 100 ? 'var(--blue)' : 'var(--red)'} opacity={v >= 100 ? 0.85 : 0.9} />
          ))}
        </svg>
      </div>
      <div className="readout">
        <span>gemiddeld: <b className="bl">{euro(stats.mean)}</b></span>
        <span>mediaan: <b className={stats.median < 100 ? 'r' : 'bl'}>{euro(stats.median)}</b></span>
        <span>op verlies: <b className="r">{Math.round(stats.loss * 100)}%</b></span>
      </div>
      {choose && <Seg options={[{ v: 1 as const, label: 'alles op één munt' }, { v: 10 as const, label: 'verdeeld over 10 munten' }]} value={coins} onChange={setCoins} />}
      <div className="controls">
        <Slider id="co-n" label="jaren" value={n} min={1} max={30} step={1} onChange={setN} show={String(n)} />
      </div>
      <div style={{ padding: '6px 4px 0' }}><button className="btn ghost" onClick={() => setSeed((s) => s + 1)}>Nieuwe spelers</button></div>
    </Frame>
  );
}
