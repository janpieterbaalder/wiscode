import { useState, type CSSProperties } from 'react';
import { Axes, Frame, Seg, Slider, fmt, fnPath, scale, useWidth } from './kit';

// Figuren voor de cursus Speltheorie en strategie.

const mono: CSSProperties = { fontFamily: 'var(--mono)' };
const pct = (v: number) => `${Math.round(v * 100)}%`;

// ---------- uitbetalingstabel ----------

type GameKey = 'dilemma' | 'coordinatie' | 'lafaard' | 'munt';
const GAMES: Record<GameKey, { moves: [string, string]; A: number[][]; B: number[][] }> = {
  dilemma: { moves: ['samenwerken', 'verraden'], A: [[3, 0], [5, 1]], B: [[3, 5], [0, 1]] },
  coordinatie: { moves: ['pizza', 'sushi'], A: [[3, 0], [0, 2]], B: [[2, 0], [0, 3]] },
  lafaard: { moves: ['uitwijken', 'doorrijden'], A: [[2, 1], [3, 0]], B: [[2, 3], [1, 0]] },
  munt: { moves: ['kop', 'munt'], A: [[1, -1], [-1, 1]], B: [[-1, 1], [1, -1]] },
};

const num = (v: number) => String(v).replace('-', '−');

/** 2×2-spel: jij kiest een rij (blauw), de ander een kolom (rood). Tik een vakje aan. */
export function Payoff({ game = 'dilemma' }: { game?: GameKey }) {
  const g = GAMES[game];
  const [cell, setCell] = useState<[number, number]>([0, 0]);
  const [best, setBest] = useState<'uit' | 'aan'>('uit');
  const [i, j] = cell;
  const bestRow = (c: number) => Math.max(g.A[0][c], g.A[1][c]);
  const bestCol = (r: number) => Math.max(g.B[r][0], g.B[r][1]);
  const isNash = (r: number, c: number) => g.A[r][c] === bestRow(c) && g.B[r][c] === bestCol(r);
  const youSwitch = g.A[1 - i][j] > g.A[i][j];
  const otherSwitch = g.B[i][1 - j] > g.B[i][j];
  const cellStyle = (r: number, c: number): CSSProperties => {
    const on = r === i && c === j;
    return {
      width: '100%', minHeight: 56, borderRadius: 10, border: 0, cursor: 'pointer', ...mono, fontSize: 17,
      background: on ? 'var(--paper-3)' : 'var(--paper-2)',
      boxShadow: best === 'aan' && isNash(r, c) ? 'inset 0 0 0 3px var(--ink)' : on ? 'inset 0 0 0 2px var(--ink-3)' : 'inset 0 0 0 1px var(--line)',
    };
  };
  const mark = (show: boolean, color: string): CSSProperties => (show ? { color, fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: 3 } : { color, fontWeight: 500 });
  return (
    <Frame caption="Jij kiest een rij, de ander een kolom. In elk vakje staat eerst jouw aantal punten (blauw), dan dat van de ander (rood). Tik een vakje aan.">
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', gap: 6, alignItems: 'center', maxWidth: 420 }}>
        <span />
        {g.moves.map((m) => <span key={m} style={{ fontSize: 13, color: 'var(--red)', fontWeight: 600, textAlign: 'center' }}>ander: {m}</span>)}
        {[0, 1].map((r) => [
          <span key={'h' + r} style={{ fontSize: 13, color: 'var(--blue)', fontWeight: 600, paddingRight: 4 }}>jij:<br />{g.moves[r]}</span>,
          ...[0, 1].map((c) => (
            <button key={`${r}${c}`} style={cellStyle(r, c)} aria-pressed={r === i && c === j} aria-label={`jij ${g.moves[r]}, ander ${g.moves[c]}: jij ${g.A[r][c]}, ander ${g.B[r][c]}`} onClick={() => setCell([r, c])}>
              <span style={mark(best === 'aan' && g.A[r][c] === bestRow(c), 'var(--blue)')}>{num(g.A[r][c])}</span>
              <span style={{ color: 'var(--ink-3)' }}> , </span>
              <span style={mark(best === 'aan' && g.B[r][c] === bestCol(r), 'var(--red)')}>{num(g.B[r][c])}</span>
              {best === 'aan' && isNash(r, c) && <span style={{ display: 'block', fontSize: 11, color: 'var(--ink)', fontFamily: 'var(--text)', fontWeight: 700 }}>evenwicht</span>}
            </button>
          )),
        ])}
      </div>
      <div className="controls">
        <Seg options={[{ v: 'uit' as const, label: 'beste antwoorden verbergen' }, { v: 'aan' as const, label: 'beste antwoorden tonen' }]} value={best} onChange={setBest} />
      </div>
      <div className="readout" style={{ flexDirection: 'column', gap: 4 }}>
        <span>Jij krijgt <b className="bl">{num(g.A[i][j])}</b>, de ander <b className="r">{num(g.B[i][j])}</b>.</span>
        <span>{youSwitch ? <>Jij wilt wisselen naar <b className="bl">{g.moves[1 - i]}</b>: dat geeft je {num(g.A[1 - i][j])}.</> : <>Jij blijft liever bij {g.moves[i]}.</>}</span>
        <span>{otherSwitch ? <>De ander wil wisselen naar <b className="r">{g.moves[1 - j]}</b>: dat geeft {num(g.B[i][1 - j])}.</> : <>De ander blijft liever bij {g.moves[j]}.</>}</span>
        {!youSwitch && !otherSwitch && <span style={{ color: 'var(--ink)', fontWeight: 700 }}>Niemand wil als enige wisselen: een Nash-evenwicht.</span>}
      </div>
    </Frame>
  );
}

// ---------- steen, papier, schaar ----------

const RPS = ['steen', 'papier', 'schaar'] as const;
const beats = (m: number) => (m + 1) % 3; // papier verslaat steen, schaar papier, steen schaar

/** Speel tegen een computer die jouw patroon probeert te leren. */
export function RockPaperScissors() {
  const [hist, setHist] = useState<{ you: number; cpu: number }[]>([]);
  const predict = (h: { you: number }[]) => {
    const counts = [0, 0, 0];
    if (h.length >= 2) {
      const last = h[h.length - 1].you;
      for (let k = 1; k < h.length; k++) if (h[k - 1].you === last) counts[h[k].you] += 2;
    }
    for (const r of h) counts[r.you] += 0.5;
    const max = Math.max(...counts);
    const top = [0, 1, 2].filter((m) => counts[m] === max);
    return top[Math.floor(Math.random() * top.length)];
  };
  const play = (h: { you: number; cpu: number }[], you: number) => [...h, { you, cpu: beats(predict(h)) }];
  const tap = (you: number) => setHist(play(hist, you));
  const random30 = () => {
    let h = hist;
    for (let k = 0; k < 30; k++) h = play(h, Math.floor(Math.random() * 3));
    setHist(h);
  };
  const res = (r: { you: number; cpu: number }) => (r.you === r.cpu ? 0 : beats(r.cpu) === r.you ? 1 : -1);
  const n = hist.length;
  const win = hist.filter((r) => res(r) === 1).length;
  const lose = hist.filter((r) => res(r) === -1).length;
  const tie = n - win - lose;
  const recent = hist.slice(-10);
  return (
    <Frame caption="De computer onthoudt wat jij na elke zet meestal kiest, en speelt daar alvast tegen. Probeer een patroon, en probeer daarna '30 keer willekeurig'. In elk vakje staat bovenaan jouw zet, daaronder die van de computer.">
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {RPS.map((m, k) => <button key={m} className="btn ghost" style={{ flex: '1 1 90px' }} onClick={() => tap(k)}>{m}</button>)}
      </div>
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', minHeight: 50, padding: '10px 2px 0' }}>
        {recent.map((r, k) => {
          const v = res(r);
          return (
            <span key={n - recent.length + k} style={{ display: 'grid', placeItems: 'center', width: 52, height: 44, borderRadius: 8, fontSize: 11, lineHeight: 1.25, textAlign: 'center', background: v === 1 ? 'var(--blue-fill)' : v === -1 ? 'var(--red-fill)' : 'var(--paper-2)', boxShadow: 'inset 0 0 0 1px var(--line)' }}>
              <span><b>{RPS[r.you]}</b><br />{RPS[r.cpu]}</span>
            </span>
          );
        })}
      </div>
      <div className="controls" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <button className="btn ghost" onClick={random30}>30 keer willekeurig</button>
        <button className="btn ghost" onClick={() => setHist([])} disabled={n === 0}>opnieuw</button>
      </div>
      <div className="readout">
        <span>rondes <b>{n}</b></span>
        <span>jij wint <b className="bl">{win}</b>{n > 0 && ` (${pct(win / n)})`}</span>
        <span>gelijk <b>{tie}</b></span>
        <span>computer wint <b className="r">{lose}</b>{n > 0 && ` (${pct(lose / n)})`}</span>
      </div>
    </Frame>
  );
}

// ---------- strafschop ----------

// Kans op een doelpunt: S[schot][duik], 0 = links, 1 = rechts.
const S = [[0.5, 0.9], [0.8, 0.6]];

/** Verwachte kans op een doelpunt als functie van de gemengde strategie van de tegenstander. */
export function Penalty({ side0 = 'schutter' }: { side0?: 'schutter' | 'keeper' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [side, setSide] = useState(side0);
  const [q, setQ] = useState(0.8);
  const h = 250;
  const sx = scale([0, 1], [44, w - 16]);
  const sy = scale([0.4, 1], [h - 30, 12]);
  // schutter kijkt naar q = kans dat de keeper links duikt; keeper kijkt naar p = kans dat de schutter links schiet
  const lineA = side === 'schutter' ? (t: number) => S[0][0] * t + S[0][1] * (1 - t) : (t: number) => S[0][0] * t + S[1][0] * (1 - t);
  const lineB = side === 'schutter' ? (t: number) => S[1][0] * t + S[1][1] * (1 - t) : (t: number) => S[0][1] * t + S[1][1] * (1 - t);
  const cross = side === 'schutter' ? 0.5 : 1 / 3;
  const a = lineA(q), b = lineB(q);
  const nameA = side === 'schutter' ? 'links schieten' : 'links duiken';
  const nameB = side === 'schutter' ? 'rechts schieten' : 'rechts duiken';
  const bestA = side === 'schutter' ? a > b : a < b;
  const tie = Math.abs(a - b) < 0.005;
  return (
    <Frame caption={side === 'schutter' ? 'Jij bent de schutter. Schuif met de kans dat de keeper naar links duikt. De lijnen geven je kans op een doelpunt.' : 'Jij bent de keeper. Schuif met de kans dat de schutter links schiet. De keeper wil de kans op een doelpunt zo klein mogelijk maken.'}>
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`${nameA}: ${pct(a)}, ${nameB}: ${pct(b)}`}>
          <Axes sx={sx} sy={sy} xStep={0.25} yStep={0.1} />
          <path className="f2" d={fnPath(lineA, sx, sy, 2)} />
          <path className="f1" d={fnPath(lineB, sx, sy, 2)} />
          <line x1={sx(q)} x2={sx(q)} y1={sy(0.4)} y2={sy(1)} stroke="var(--ink-3)" strokeDasharray="4 4" />
          <circle cx={sx(q)} cy={sy(a)} r={6} fill="var(--blue)" />
          <circle cx={sx(q)} cy={sy(b)} r={6} fill="var(--red)" />
          <circle cx={sx(cross)} cy={sy(lineA(cross))} r={4} fill="none" stroke="var(--ink)" strokeWidth={2} />
          <text x={sx(0) + 4} y={sy(lineA(0)) - 8} style={{ fill: 'var(--blue)', fontWeight: 600 }}>{nameA}</text>
          <text x={sx(1) - 4} y={sy(lineB(1)) + (lineB(1) > lineA(1) ? -8 : 16)} textAnchor="end" style={{ fill: 'var(--red)', fontWeight: 600 }}>{nameB}</text>
        </svg>
      </div>
      <div className="controls">
        <Seg options={[{ v: 'schutter' as const, label: 'jij schiet' }, { v: 'keeper' as const, label: 'jij keept' }]} value={side} onChange={(v) => { setSide(v); setQ(0.8); }} />
        <Slider id="pen-q" label={side === 'schutter' ? 'kans dat de keeper links duikt' : 'kans dat de schutter links schiet'} value={q} min={0} max={1} step={0.01} onChange={setQ} show={pct(q)} />
      </div>
      <div className="readout">
        <span>{nameA}: <b className="bl">{pct(a)}</b> doelpunt</span>
        <span>{nameB}: <b className="r">{pct(b)}</b> doelpunt</span>
        <span>{tie ? 'beide keuzes zijn even goed' : <>beste keuze: <b className={bestA ? 'bl' : 'r'}>{bestA ? nameA : nameB}</b></>}</span>
      </div>
    </Frame>
  );
}

// ---------- herhaald gevangenendilemma ----------

type Strat = 'samen' | 'verraad' | 'lol' | 'wrok' | 'toeval';
const STRATS: { v: Strat; label: string }[] = [
  { v: 'samen', label: 'altijd samenwerken' },
  { v: 'verraad', label: 'altijd verraden' },
  { v: 'lol', label: 'leer om leer' },
  { v: 'wrok', label: 'wrok' },
  { v: 'toeval', label: 'toeval' },
];
const PTS: Record<string, [number, number]> = { SS: [3, 3], SV: [0, 5], VS: [5, 0], VV: [1, 1] };

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function move(s: Strat, other: string[], rnd: () => number): 'S' | 'V' {
  if (s === 'samen') return 'S';
  if (s === 'verraad') return 'V';
  if (s === 'lol') return other.length ? (other[other.length - 1] as 'S' | 'V') : 'S';
  if (s === 'wrok') return other.includes('V') ? 'V' : 'S';
  return rnd() < 0.5 ? 'S' : 'V';
}

/** Twee strategieën spelen het gevangenendilemma een aantal rondes tegen elkaar. */
export function Repeated({ you0 = 'lol', other0 = 'verraad' }: { you0?: Strat; other0?: Strat }) {
  const [you, setYou] = useState<Strat>(you0);
  const [other, setOther] = useState<Strat>(other0);
  const [rounds, setRounds] = useState(10);
  const rA = mulberry(11), rB = mulberry(29);
  const a: string[] = [], b: string[] = [];
  let pa = 0, pb = 0;
  for (let k = 0; k < rounds; k++) {
    const ma = move(you, b, rA), mb = move(other, a, rB);
    a.push(ma); b.push(mb);
    const [x, y] = PTS[ma + mb];
    pa += x; pb += y;
  }
  const dot = (m: string, k: number) => (
    <span key={k} title={m === 'S' ? 'samenwerken' : 'verraden'} style={{ width: 13, height: 13, borderRadius: 7, background: m === 'S' ? 'var(--blue)' : 'var(--red)', display: 'inline-block' }} />
  );
  return (
    <Frame caption="Blauw is samenwerken, rood is verraden. Per ronde: allebei samenwerken 3 en 3, allebei verraden 1 en 1, en wie verraadt terwijl de ander samenwerkt krijgt 5 tegen 0.">
      <div style={{ display: 'grid', gap: 8, padding: '4px 2px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 44, fontSize: 13, color: 'var(--ink-2)', fontWeight: 600 }}>jij</span>
          <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>{a.map(dot)}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 44, fontSize: 13, color: 'var(--ink-2)', fontWeight: 600 }}>ander</span>
          <div style={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>{b.map(dot)}</div>
        </div>
      </div>
      <div className="controls">
        <div><div className="tiny muted" style={{ marginBottom: 6 }}>jouw strategie</div><Seg options={STRATS} value={you} onChange={setYou} /></div>
        <div><div className="tiny muted" style={{ marginBottom: 6 }}>strategie van de ander</div><Seg options={STRATS} value={other} onChange={setOther} /></div>
        <Slider id="rep-n" label="rondes" value={rounds} min={1} max={20} step={1} onChange={setRounds} show={String(rounds)} />
      </div>
      <div className="readout">
        <span>jij <b>{pa}</b> punten</span>
        <span>ander <b>{pb}</b> punten</span>
        <span>samen <b>{pa + pb}</b></span>
      </div>
    </Frame>
  );
}

// ---------- veiling ----------

/** Winst bij een verzegelde veiling, als functie van het hoogste bod van de anderen. */
export function Auction({ kind0 = 'tweede' }: { kind0?: 'tweede' | 'eerste' }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [kind, setKind] = useState(kind0);
  const [bid, setBid] = useState(80);
  const [hi, setHi] = useState(70);
  const v = 60;
  const h = 240;
  const sx = scale([0, 100], [40, w - 14]);
  const sy = scale([-40, 70], [h - 26, 12]);
  const profit = (b: number) => (x: number) => (x < b ? (kind === 'tweede' ? v - x : v - b) : 0);
  const mine = profit(bid), honest = profit(v);
  const win = hi < bid;
  const pay = kind === 'tweede' ? hi : bid;
  // gebied waar jouw bod iets anders oplevert dan eerlijk bieden
  const lo = Math.min(bid, v), up = Math.max(bid, v);
  return (
    <Frame caption="Jij vindt het voorwerp €60 waard. De horizontale as is het hoogste bod van de anderen, dat je niet kent. Rood is jouw winst met jouw bod, de stippellijn je winst als je precies €60 biedt.">
      <div ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label={`Bod ${bid}: ${win ? `je wint en betaalt ${pay}` : 'je verliest'}`}>
          {kind === 'tweede' && bid !== v && <rect x={sx(lo)} y={12} width={sx(up) - sx(lo)} height={h - 38} fill="var(--red-soft)" />}
          <Axes sx={sx} sy={sy} xStep={20} yStep={20} />
          <path className="f3" d={fnPath(honest, sx, sy, 400)} />
          <path className="f1" d={fnPath(mine, sx, sy, 400)} />
          <line x1={sx(hi)} x2={sx(hi)} y1={12} y2={h - 26} stroke="var(--blue)" strokeDasharray="4 4" />
          <circle cx={sx(hi)} cy={sy(mine(hi))} r={6} fill="var(--red)" />
          <text x={sx(100) - 2} y={sy(-40) - 6} textAnchor="end">hoogste ander bod (€)</text>
          <text x={sx(0) + 4} y={20}>jouw winst (€)</text>
        </svg>
      </div>
      <div className="controls">
        <Seg options={[{ v: 'tweede' as const, label: 'tweedeprijsveiling' }, { v: 'eerste' as const, label: 'eersteprijsveiling' }]} value={kind} onChange={setKind} />
        <Slider id="auc-b" label="jouw bod" value={bid} min={0} max={100} step={5} onChange={setBid} show={`€${bid}`} />
        <Slider id="auc-h" label="hoogste bod van de anderen" value={hi} min={0} max={100} step={5} onChange={setHi} show={`€${hi}`} />
      </div>
      <div className="readout">
        {win ? <span>je wint en betaalt <b>€{pay}</b>, winst <b className={v - pay < 0 ? 'r' : 'bl'}>€{fmt(v - pay)}</b></span> : <span>je verliest de veiling, winst <b>€0</b></span>}
        <span>met een bod van €60: {hi < v ? <>winst <b>€{kind === 'tweede' ? v - hi : 0}</b></> : <>verlies je, winst <b>€0</b></>}</span>
      </div>
    </Frame>
  );
}

// ---------- stemmen ----------

type Profile = 'drie' | 'kringloop';
const PROFILES: Record<Profile, { ranks: string[][]; sizes: number[] }> = {
  drie: { ranks: [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'B', 'A']], sizes: [8, 4, 7] },
  kringloop: { ranks: [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']], sizes: [5, 4, 3] },
};
const CANDS = ['A', 'B', 'C'];

function winners(score: Record<string, number>, among = CANDS) {
  const max = Math.max(...among.map((c) => score[c]));
  return among.filter((c) => score[c] === max);
}

/** Drie groepen kiezers met elk een rangorde; vier stemmethodes geven elk een winnaar. */
export function Voting({ profile0 = 'drie' }: { profile0?: Profile }) {
  const [profile, setProfile] = useState(profile0);
  const [sizes, setSizes] = useState(PROFILES[profile0].sizes);
  const ranks = PROFILES[profile].ranks;
  const groups = ranks.map((r, k) => ({ r, n: sizes[k] }));
  const prefers = (x: string, y: string) => groups.reduce((s, g) => s + (g.r.indexOf(x) < g.r.indexOf(y) ? g.n : 0), 0);
  const first: Record<string, number> = { A: 0, B: 0, C: 0 };
  const borda: Record<string, number> = { A: 0, B: 0, C: 0 };
  for (const g of groups) {
    first[g.r[0]] += g.n;
    g.r.forEach((c, k) => { borda[c] += g.n * (2 - k); });
  }
  const plural = winners(first);
  const finalists = [...CANDS].sort((x, y) => first[y] - first[x] || x.localeCompare(y)).slice(0, 2);
  const [f1, f2] = finalists;
  const r1 = prefers(f1, f2), r2 = prefers(f2, f1);
  const runoff = r1 === r2 ? [f1, f2] : [r1 > r2 ? f1 : f2];
  const bordaW = winners(borda);
  const pairs: [string, string][] = [['A', 'B'], ['B', 'C'], ['A', 'C']];
  const condorcet = CANDS.filter((c) => CANDS.every((d) => d === c || prefers(c, d) > prefers(d, c)));
  const show = (ws: string[]) => (ws.length === 1 ? ws[0] : `gelijk: ${ws.join(' en ')}`);
  const rows: [string, string, string][] = [
    ['meeste stemmen', CANDS.map((c) => `${c} ${first[c]}`).join(' · '), show(plural)],
    ['tweede ronde', `${f1} ${r1} · ${f2} ${r2}`, show(runoff)],
    ['Borda', CANDS.map((c) => `${c} ${borda[c]}`).join(' · '), show(bordaW)],
    ['een tegen een', pairs.map(([x, y]) => `${x}–${y} ${prefers(x, y)}–${prefers(y, x)}`).join(' · '), condorcet.length ? condorcet[0] : 'niemand'],
  ];
  const setSize = (k: number, n: number) => setSizes(sizes.map((s, i) => (i === k ? n : s)));
  return (
    <Frame caption="Elke groep kiezers heeft een rangorde, van meest naar minst gewild. Schuif met de groottes en kijk hoe de winnaar per methode verandert.">
      <div className="controls">
        <Seg options={[{ v: 'drie' as const, label: 'drie methodes, drie winnaars' }, { v: 'kringloop' as const, label: 'kringloop' }]} value={profile} onChange={(p) => { setProfile(p); setSizes(PROFILES[p].sizes); }} />
        {groups.map((g, k) => (
          <Slider key={k} id={`vote-${k}`} label={<span style={mono}>{g.r.join(' > ')}</span>} value={g.n} min={0} max={12} step={1} onChange={(n) => setSize(k, n)} show={`${g.n} kiezers`} />
        ))}
      </div>
      <div style={{ display: 'grid', gap: 6, padding: '8px 2px 2px' }}>
        {rows.map(([name, count, win]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--line)', paddingBottom: 6 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14.5, fontWeight: 600 }}>{name}</div>
              <div style={{ ...mono, fontSize: 12.5, color: 'var(--ink-3)' }}>{count}</div>
            </div>
            <b style={{ ...mono, fontSize: 16, color: 'var(--red)', textAlign: 'right' }}>{win}</b>
          </div>
        ))}
      </div>
    </Frame>
  );
}
