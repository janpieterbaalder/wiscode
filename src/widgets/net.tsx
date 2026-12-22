import { useMemo, useState } from 'react';
import { Frame, Seg, Slider, reduceMotion, useInterval, useWidth } from './kit';

// Figuren voor de cursus Hoe het internet werkt.

const nl = (v: number, d = 0) => v.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });

// ---------- een netwerkje van zeven knopen ----------

type Edge = [number, number, number];
const NODES: { t: string; p: [number, number] }[] = [{ t: 'jij', p: [0.07, 0.5] }, { t: 'B', p: [0.3, 0.17] }, { t: 'C', p: [0.3, 0.83] }, { t: 'D', p: [0.5, 0.5] }, { t: 'E', p: [0.72, 0.17] }, { t: 'F', p: [0.72, 0.83] }, { t: 'vriend', p: [0.93, 0.5] }];
const EDGES: Edge[] = [[0, 1, 2], [0, 2, 3], [1, 3, 2], [2, 3, 1], [1, 4, 5], [3, 4, 2], [3, 5, 2], [2, 5, 4], [4, 6, 2], [5, 6, 3]];

function shortest(w: (number | null)[], from: number, to: number): number[] | null {
  const d = NODES.map(() => Infinity), prev = NODES.map(() => -1), done = new Set<number>(); d[from] = 0;
  for (;;) { let u = -1; d.forEach((v, i) => { if (!done.has(i) && v < Infinity && (u < 0 || v < d[u])) u = i; }); if (u < 0) return null; if (u === to) break; done.add(u); EDGES.forEach(([a, b], i) => { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && w[i] !== null && d[u] + w[i]! < d[v]) { d[v] = d[u] + w[i]!; prev[v] = u; } }); }
  const path = [to]; while (path[0] !== from) path.unshift(prev[path[0]]); return path;
}

/** Tekening van de verbindingen; tik erop om er een door te knippen. */
function Wires({ W, H, cut, toggle, weights }: { W: number; H: number; cut: boolean[]; toggle: (i: number) => void; weights?: boolean }) {
  return (
    <g>{EDGES.map(([a, b, k], i) => { const [x1, y1] = NODES[a].p, [x2, y2] = NODES[b].p, mx = ((x1 + x2) / 2) * W, my = ((y1 + y2) / 2) * H; return (
      <g key={i} role="button" aria-label={`Verbinding ${NODES[a].t} en ${NODES[b].t}${cut[i] ? ', kapot' : ''}`} onClick={() => toggle(i)} style={{ cursor: 'pointer' }}>
        <line x1={x1 * W} y1={y1 * H} x2={x2 * W} y2={y2 * H} stroke="transparent" strokeWidth={30} />
        <line x1={x1 * W} y1={y1 * H} x2={x2 * W} y2={y2 * H} stroke={cut[i] ? 'var(--line)' : 'var(--ink-3)'} strokeWidth={cut[i] ? 2 : 3} strokeDasharray={cut[i] ? '3 7' : undefined} />
        {cut[i] ? <text x={mx} y={my + 6} textAnchor="middle" fontSize={18} fontWeight={700} style={{ fill: 'var(--red)' }}>✗</text> : weights && <g><circle cx={mx} cy={my} r={10} fill="var(--paper-2)" /><text x={mx} y={my + 4} textAnchor="middle" fontSize={12.5}>{k}</text></g>}
      </g>); })}</g>
  );
}

const TEXT = 'WELTERUSTEN!', PARTS = 6;

/** Een bericht in zes pakketjes, elk langs zijn eigen weg. */
export function PacketTrip() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [cut, setCut] = useState<boolean[]>(EDGES.map(() => false));
  const [seed, setSeed] = useState(2);
  const [t, setT] = useState(0);
  const [run, setRun] = useState(false);
  const trips = useMemo(() => { let s = seed * 7919; const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; }; return Array.from({ length: PARTS }, (_, i) => { const load = EDGES.map(([, , k], j) => (cut[j] ? null : k * (0.45 + 1.4 * rnd()))), path = shortest(load, 0, 6); if (!path) return null; let at = i * 0.7; const legs = path.slice(1).map((v, k) => { const u = path[k], e = EDGES.findIndex(([a, b]) => (a === u && b === v) || (a === v && b === u)), leg = { u, v, a: at, b: at + load[e]! }; at = leg.b; return leg; }); return { legs, end: at }; }); }, [cut, seed]);
  const end = Math.max(0, ...trips.map((p) => p?.end ?? 0)), T = Math.min(t, end);
  useInterval(() => setT((v) => { if (v >= end) { setRun(false); return end; } return v + (reduceMotion() ? 1 : 0.12); }), run ? (reduceMotion() ? 500 : 50) : null);
  const order = trips.map((p, i) => [p?.end ?? Infinity, i]).filter(([e]) => e <= T + 1e-9).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  const W = Math.min(w, 480), H = 210;
  return (
    <Frame caption="Hetzelfde bericht, in zes genummerde pakketjes. Elk pakketje neemt de weg die op dat moment het snelst is. Tik op een verbinding om hem door te knippen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`${order.length} van ${PARTS} pakketjes aangekomen`} style={{ width: W }}>
          <Wires W={W} H={H} cut={cut} toggle={(i) => { setCut((c) => c.map((v, j) => (j === i ? !v : v))); setT(0); }} />
          {NODES.map((n, i) => <g key={i}><circle cx={n.p[0] * W} cy={n.p[1] * H} r={i === 0 || i === 6 ? 17 : 13} fill={i === 0 || i === 6 ? 'var(--ink)' : 'var(--paper-3)'} stroke="var(--ink)" strokeWidth={1.5} />{(i === 0 || i === 6) && <text x={n.p[0] * W} y={n.p[1] * H + 34} textAnchor="middle" fontSize={12.5}>{n.t}</text>}</g>)}
          {trips.map((p, i) => { const l = p?.legs.find((q) => T >= q.a && T < q.b); if (!l) return null; const f = (T - l.a) / (l.b - l.a), a = NODES[l.u].p, b = NODES[l.v].p, x = (a[0] + (b[0] - a[0]) * f) * W, y = (a[1] + (b[1] - a[1]) * f) * H; return <g key={i} style={{ pointerEvents: 'none' }}><rect x={x - 12} y={y - 12} width={24} height={24} rx={5} fill="var(--red)" /><text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} style={{ fill: 'var(--paper)' }}>{i + 1}</text></g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite">{trips[0] === null ? <span><b className="r">geen enkele weg</b> meer over</span> : <span>volgorde van aankomst <b>{order.map((i) => i + 1).join(' ') || '…'}</b></span>}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, margin: '4px 0 10px' }}>{Array.from({ length: PARTS }, (_, i) => <div key={i} style={{ textAlign: 'center', padding: '6px 0', borderRadius: 8, border: `2px solid ${order.includes(i) ? 'var(--blue)' : 'var(--line)'}`, background: 'var(--paper)', fontFamily: 'var(--mono)', fontWeight: 700 }}>{order.includes(i) ? TEXT.slice(2 * i, 2 * i + 2) : '··'}</div>)}</div>
      <div className="seg"><button onClick={() => { if (t >= end) setT(0); setRun((r) => !r); }}>{run ? 'Pauze' : 'Verstuur'}</button><button onClick={() => { setSeed((s) => s + 1); setT(0); setRun(true); }}>Nog een keer</button><button onClick={() => { setCut(EDGES.map(() => false)); setT(0); setRun(false); }}>Alles heel</button></div>
    </Frame>
  );
}

const FAR = 16;

/** Elke router kent alleen zijn buren en neemt hun afstand over. */
export function Gossip() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [cut, setCut] = useState<boolean[]>(EDGES.map(() => false));
  const fresh: number[] = NODES.map((_, i) => (i === 6 ? 0 : FAR));
  const [st, setSt] = useState({ d: fresh, r: 0 });
  const next = (d: number[]) => d.map((_, v) => (v === 6 ? 0 : Math.min(FAR, ...EDGES.flatMap(([a, b, k], i) => (cut[i] ? [] : a === v ? [d[b] + k] : b === v ? [d[a] + k] : [])))));
  const nd = next(st.d), calm = nd.every((v, i) => v === st.d[i]);
  const via = (v: number) => (v === 6 || st.d[v] >= FAR ? null : EDGES.flatMap(([a, b, k], i) => { const u = a === v ? b : b === v ? a : -1; return u < 0 || cut[i] || st.d[u] + k !== st.d[v] ? [] : [u]; })[0] ?? null);
  const W = Math.min(w, 480), H = 230;
  return (
    <Frame caption="Het getal in een router is de afstand tot je vriend, voor zover die router weet. Elke ronde vraagt hij het zijn buren en telt hij de weg daarheen erbij. Tik op een verbinding om hem door te knippen.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Afstanden na ronde ${st.r}: ${st.d.map((v) => (v >= FAR ? 'onbekend' : v)).join(', ')}`} style={{ width: W }}>
          <Wires W={W} H={H} cut={cut} toggle={(i) => setCut((c) => c.map((v, j) => (j === i ? !v : v)))} weights />
          {NODES.map((n, v) => { const u = via(v); if (u === null) return null; const a = n.p, b = NODES[u].p, dx = (b[0] - a[0]) * W, dy = (b[1] - a[1]) * H, L = Math.hypot(dx, dy), x = a[0] * W + (dx / L) * 38, y = a[1] * H + (dy / L) * 38, ang = (Math.atan2(dy, dx) * 180) / Math.PI; return <g key={v} style={{ pointerEvents: 'none' }}><line x1={a[0] * W} y1={a[1] * H} x2={x} y2={y} stroke="var(--red)" strokeWidth={4} /><path d="M0 0L-11 -6V6Z" transform={`translate(${x + (dx / L) * 5} ${y + (dy / L) * 5}) rotate(${ang})`} fill="var(--red)" /></g>; })}
          {NODES.map((n, i) => { const known = st.d[i] < FAR; return <g key={i} style={{ pointerEvents: 'none' }}><circle cx={n.p[0] * W} cy={n.p[1] * H} r={18} fill={i === 6 ? 'var(--ink)' : known ? 'var(--blue)' : 'var(--paper-3)'} stroke="var(--ink)" strokeWidth={1.5} /><text x={n.p[0] * W} y={n.p[1] * H + 6} textAnchor="middle" fontSize={16} fontWeight={700} style={{ fill: i === 6 || known ? 'var(--paper)' : 'var(--ink-2)' }}>{known ? st.d[i] : '?'}</text>{(i === 0 || i === 6) && <text x={n.p[0] * W} y={n.p[1] * H + 36} textAnchor="middle" fontSize={12.5}>{n.t}</text>}</g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>ronde <b>{st.r}</b></span>{calm && st.r > 0 && <span>er verandert <b className="bl">niets meer</b></span>}</div>
      <div className="seg"><button disabled={calm && st.r > 0} onClick={() => setSt((s) => ({ d: next(s.d), r: s.r + 1 }))}>Volgende ronde</button><button onClick={() => { setCut(EDGES.map(() => false)); setSt({ d: fresh, r: 0 }); }}>Opnieuw</button></div>
    </Frame>
  );
}

// ---------- een adres in bits ----------

/** 32 bits, met een grens tussen netwerk en apparaat. */
export function IpBits() {
  const [oct, setOct] = useState([192, 168, 1, 20]);
  const [n, setN] = useState(24);
  const size = 2 ** (32 - n), num = oct.reduce((s, v) => s * 256 + v, 0), base = Math.floor(num / size) * size, str = (v: number) => [24, 16, 8, 0].map((k) => Math.floor(v / 2 ** k) % 256).join('.');
  return (
    <Frame caption="Een IP-adres is 32 bits, opgeschreven als vier getallen. Blauw is het netwerk, rood het apparaat daarbinnen. Tik op een bit om hem om te zetten.">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr) 44px', gap: 3, alignItems: 'center', maxWidth: 420 }}>
        {oct.flatMap((v, r) => [...Array.from({ length: 8 }, (_, k) => { const i = r * 8 + k, on = (v >> (7 - k)) & 1, c = i < n ? 'var(--blue)' : 'var(--red)'; return <button key={i} aria-label={`Bit ${i + 1}: ${on}`} onClick={() => setOct((o) => o.map((q, j) => (j === r ? q ^ (1 << (7 - k)) : q)))} style={{ minHeight: 38, padding: 0, borderRadius: 6, border: `2px solid ${c}`, background: on ? c : 'var(--paper)', color: on ? 'var(--paper)' : 'var(--ink)', fontFamily: 'var(--mono)', fontWeight: 700, cursor: 'pointer' }}>{on}</button>; }), <b key={'o' + r} style={{ fontFamily: 'var(--mono)', textAlign: 'right' }}>{v}</b>])}
      </div>
      <div className="readout" aria-live="polite"><span>adres <b>{oct.join('.')}</b></span><span>netwerk <b className="bl">{str(base)}/{n}</b></span><span>adressen in dit netwerk <b className="r">{nl(size)}</b></span></div>
      <div className="controls"><Slider id="ip-n" label="bits voor het netwerk" value={n} min={8} max={32} step={1} onChange={setN} show={`/${n}`} /></div>
    </Frame>
  );
}

// ---------- nummeren en bevestigen ----------

const HOP = 3, WAIT = 8, NP = 5;
type Arrow = { at: number; down: boolean; n: number; lost: boolean; again: boolean };

/** Een tijdlijn van pakketjes en bevestigingen, met pech en een venster. */
export function TcpLine({ w0 = 1 }: { w0?: number }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [win, setWin] = useState(w0);
  const [bad, setBad] = useState<number[]>([]);
  const { arrows, end } = useMemo(() => {
    const arrows: Arrow[] = [], got = new Set<number>(), sent: Record<number, number> = {}; let base = 0, next = 1, t = 0;
    for (; t < 90 && base < NP; t++) {
      arrows.forEach((a) => { if (a.lost || a.at + HOP !== t) return; if (a.down) { got.add(a.n); let k = 0; while (got.has(k + 1)) k++; arrows.push({ at: t, down: false, n: k, lost: false, again: false }); } else base = Math.max(base, a.n); });
      if (base >= NP) break;
      const old = base + 1;
      if (sent[old] !== undefined && t - sent[old] >= WAIT) { arrows.push({ at: t, down: true, n: old, lost: false, again: true }); sent[old] = t; }
      else if (next <= NP && next <= base + win) { arrows.push({ at: t, down: true, n: next, lost: bad.includes(next), again: false }); sent[next] = t; next++; }
    }
    return { arrows, end: t };
  }, [win, bad]);
  const W = Math.min(w, 440), xa = 52, xb = W - 52, u = 13, y = (t: number) => 34 + t * u, H = y(end) + 14;
  return (
    <Frame caption="De tijd loopt naar beneden. Rood zijn pakketjes, blauw zijn bevestigingen. Een blauw getal betekent: alles tot en met dit nummer heb ik.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Vijf pakketjes met venster ${win}, klaar na ${end} tellen`} style={{ width: W }}>
          <text x={xa} y={18} textAnchor="middle" fontSize={13}>zender</text><text x={xb} y={18} textAnchor="middle" fontSize={13}>ontvanger</text>
          <line x1={xa} x2={xa} y1={26} y2={H - 4} stroke="var(--ink)" strokeWidth={2} /><line x1={xb} x2={xb} y1={26} y2={H - 4} stroke="var(--ink)" strokeWidth={2} />
          {arrows.map((a, i) => { const x1 = a.down ? xa : xb, x2 = a.down ? xb : xa, f = a.lost ? 0.5 : 1, px = x1 + (x2 - x1) * f, py = y(a.at) + HOP * u * f, c = a.down ? 'var(--red)' : 'var(--blue)', lx = x1 + (a.down ? -1 : 1) * 14; return <g key={i}><line x1={x1} y1={y(a.at)} x2={px} y2={py} stroke={c} strokeWidth={a.down ? 2.6 : 1.8} strokeDasharray={a.again ? '7 4' : undefined} />{a.lost ? <text x={px} y={py + 7} textAnchor="middle" fontSize={20} fontWeight={700} style={{ fill: 'var(--red)' }}>✗</text> : <circle cx={px} cy={py} r={3.5} fill={c} />}<text x={lx} y={y(a.at) + 5} textAnchor="middle" fontSize={13} fontWeight={700} style={{ fill: c }}>{a.n}</text></g>; })}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>klaar na <b className="r">{end}</b> tellen</span><span>pakketjes verstuurd <b>{arrows.filter((a) => a.down).length}</b></span></div>
      <div className="controls"><Slider id="tcp-w" label="venster: zoveel mogen er onderweg zijn" value={win} min={1} max={5} step={1} onChange={setWin} show={String(win)} /></div>
      <div className="seg">{[1, 2, 3, 4, 5].map((n) => <button key={n} aria-pressed={bad.includes(n)} onClick={() => setBad((b) => (b.includes(n) ? b.filter((v) => v !== n) : [...b, n]))}>raak {n} kwijt</button>)}</div>
    </Frame>
  );
}

// ---------- namen opzoeken ----------

const ACT = [{ t: 'jouw computer', p: [0.14, 0.5] }, { t: 'opzoekhulp', p: [0.46, 0.5] }, { t: 'de wortel', p: [0.84, 0.14] }, { t: 'server van .nl', p: [0.84, 0.5] }, { t: 'server van voorbeeld.nl', p: [0.84, 0.86] }];
const COLD: [number, number, string][] = [[0, 1, 'Wat is het adres van www.voorbeeld.nl?'], [1, 2, 'Weet jij www.voorbeeld.nl?'], [2, 1, 'Nee. Maar voor alles op .nl moet je dáár zijn.'], [1, 3, 'Weet jij www.voorbeeld.nl?'], [3, 1, 'Nee. Maar voorbeeld.nl heeft een eigen server, dáár.'], [1, 4, 'Weet jij www.voorbeeld.nl?'], [4, 1, 'Ja! Dat is 203.0.113.7. Een uur geldig.'], [1, 0, 'Het is 203.0.113.7. Ik onthoud het een uur.']];
const WARM: [number, number, string][] = [[0, 1, 'Wat is het adres van www.voorbeeld.nl?'], [1, 0, 'Dat weet ik nog! 203.0.113.7.']];

/** Een naam opzoeken, van rechts naar links, en daarna uit het geheugen. */
export function DnsWalk() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [k, setK] = useState(0);
  const [warm, setWarm] = useState(false);
  const S = warm ? WARM : COLD, cur = k ? S[k - 1] : null, done = k === S.length, W = Math.min(w, 480), H = 220, bw = Math.min(104, W * 0.29);
  return (
    <Frame caption="De opzoekhulp is meestal een computer van je internetprovider. Hij doet het vraagwerk voor jou.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={cur ? `${ACT[cur[0]].t} zegt: ${cur[2]}` : 'Nog niets gevraagd'} style={{ width: W }}>
          {[[0, 1], [1, 2], [1, 3], [1, 4]].map(([a, b]) => <line key={b} x1={ACT[a].p[0] * W} y1={ACT[a].p[1] * H} x2={ACT[b].p[0] * W} y2={ACT[b].p[1] * H} stroke="var(--line)" strokeWidth={3} />)}
          {cur && (() => { const a = ACT[cur[0]].p, b = ACT[cur[1]].p; return <line x1={a[0] * W} y1={a[1] * H} x2={b[0] * W} y2={b[1] * H} stroke="var(--red)" strokeWidth={5} />; })()}
          {ACT.map((n, i) => { const on = cur && (cur[0] === i || cur[1] === i), words = n.t === 'server van voorbeeld.nl' ? ['server van', 'voorbeeld.nl'] : n.t === 'jouw computer' ? ['jouw', 'computer'] : n.t === 'server van .nl' ? ['server', 'van .nl'] : [n.t], x = Math.min(W - bw / 2 - 2, Math.max(bw / 2 + 2, n.p[0] * W)), y = Math.min(H - 26, Math.max(26, n.p[1] * H)); return <g key={i}><rect x={x - bw / 2} y={y - 24} width={bw} height={48} rx={10} fill={cur && cur[0] === i ? 'var(--red)' : 'var(--paper)'} stroke={on ? 'var(--red)' : 'var(--ink-3)'} strokeWidth={on ? 3 : 1.5} />{words.map((t, j) => <text key={j} x={x} y={y + 5 + (j - (words.length - 1) / 2) * 16} textAnchor="middle" fontSize={12.5} fontWeight={600} style={{ fill: cur && cur[0] === i ? 'var(--paper)' : 'var(--ink)' }}>{t}</text>)}</g>; })}
        </svg>
      </div>
      <div style={{ minHeight: 62, padding: '8px 12px', borderRadius: 10, background: 'var(--paper)', borderLeft: '4px solid var(--red)', margin: '8px 0' }} aria-live="polite">{cur ? <><b>{ACT[cur[0]].t}:</b> {cur[2]}</> : <span style={{ color: 'var(--ink-2)' }}>Druk op "Volgende stap".</span>}</div>
      <div className="readout"><span>berichten <b className="r">{k}</b></span></div>
      <div className="seg"><button disabled={done} onClick={() => setK((v) => v + 1)}>Volgende stap</button><button disabled={!done} onClick={() => { setWarm(true); setK(0); }}>Vraag het nog eens</button><button onClick={() => { setWarm(false); setK(0); }}>Alles vergeten</button></div>
    </Frame>
  );
}

// ---------- een pagina laden ----------

/** Waar gaat de tijd heen tussen Enter en het beeld? */
export function PageLoad() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [km, setKm] = useState(6000);
  const [sp, setSp] = useState(2);
  const [near, setNear] = useState(false);
  const speeds = [2, 10, 50, 200, 1000], mbit = speeds[sp], rtt = (2 * km) / 200 + 5, r2 = near ? 10 : rtt, dl = (kb: number) => (kb * 8) / mbit;
  let t = 0; const rows: [string, number, number, number][] = []; // naam, begin, wachten, ophalen
  const push = (n: string, a: number, b = 0) => { rows.push([n, t, a, b]); t += a + b; };
  push('naam opzoeken', 20); push('verbinding maken', rtt); push('slotje (TLS)', rtt); push('de pagina', rtt + 40, dl(30));
  const t0 = t; let q = t0 + r2; [['opmaak', 100], ['script', 400], ['foto', 1500]].forEach(([n, kb]) => { const d = dl(kb as number); rows.push([n as string, t0, q - t0, d]); q += d; });
  const total = q, W = Math.min(w, 480), x0 = 108, s = (W - x0 - 6) / total, H = rows.length * 28 + 8;
  return (
    <Frame caption="Oranje is wachten tot het eerste antwoord er is, blauw is ophalen. Licht in glasvezel haalt ongeveer 200 kilometer per milliseconde. Dit is een vereenvoudigd model.">
      <div ref={ref}>
        <svg className="fig" width={W} height={H} role="img" aria-label={`Pagina klaar na ${Math.round(total)} milliseconden`} style={{ width: W }}>
          {rows.map(([n, a, b, c], i) => <g key={n}><text x={x0 - 8} y={i * 28 + 21} textAnchor="end" fontSize={12.5}>{n}</text><rect x={x0 + a * s} y={i * 28 + 8} width={Math.max(1, b * s)} height={18} rx={3} fill="var(--warn)" /><rect x={x0 + (a + b) * s} y={i * 28 + 8} width={c * s} height={18} rx={3} fill="var(--blue)" /></g>)}
        </svg>
      </div>
      <div className="readout" aria-live="polite"><span>heen en weer <b>{Math.round(rtt)}</b> ms</span><span>klaar na <b className="r">{nl(total)}</b> ms</span></div>
      <div className="controls"><Slider id="pag-k" label="afstand tot de server" value={km} min={100} max={18000} step={100} onChange={setKm} show={`${nl(km)} km`} /><Slider id="pag-s" label="snelheid van je verbinding" value={sp} min={0} max={4} step={1} onChange={setSp} show={`${nl(mbit)} Mbit/s`} /></div>
      <div className="seg"><button aria-pressed={near} onClick={() => setNear((v) => !v)}>kopie van opmaak, script en foto dichtbij</button></div>
    </Frame>
  );
}

// ---------- een certificaat controleren ----------

const FLAWS = [{ v: 'naam', label: 'andere naam' }, { v: 'datum', label: 'verlopen' }, { v: 'uitgever', label: 'onbekende uitgever' }, { v: 'tekst', label: 'tekst aangepast' }];

/** Wat de browser nakijkt voordat het slotje verschijnt. */
export function Certificate() {
  const [bad, setBad] = useState<string[]>([]);
  const has = (v: string) => bad.includes(v), ok = bad.length === 0;
  const checks: [string, boolean, string][] = [
    ['Staat mijnbank.nl erop?', !has('naam'), 'Er staat mijnbamk.nl. Dat is iemand anders.'],
    ['Is het nog geldig?', !has('datum'), 'Het is vorige maand verlopen.'],
    ['Klopt de handtekening bij de tekst?', !has('tekst'), 'De tekst is veranderd nadat er getekend is.'],
    ['Leidt de keten naar iemand die ik vertrouw?', !has('uitgever'), 'Deze uitgever staat niet op mijn lijst.'],
  ];
  const card = (t: string, sub: string, c: string) => <div style={{ padding: '8px 12px', borderRadius: 10, border: `2px solid ${c}`, background: 'var(--paper)' }}><b>{t}</b><div style={{ fontSize: 13.5, color: 'var(--ink-2)' }}>{sub}</div></div>;
  const arrow = <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-2)' }}>↑ getekend door</div>;
  return (
    <Frame caption="Je browser heeft een vaste lijst van hoofduitgevers die hij vertrouwt. Alles moet kloppen, anders komt er een waarschuwing.">
      <div style={{ display: 'grid', gap: 4 }}>
        {card(has('naam') ? 'mijnbamk.nl' : 'mijnbank.nl', `Openbare sleutel van deze site. ${has('datum') ? 'Geldig tot vorige maand.' : 'Nog twee maanden geldig.'}`, has('naam') || has('datum') || has('tekst') ? 'var(--red)' : 'var(--blue)')}{arrow}
        {card('Tussenuitgever', 'Mag namens de hoofduitgever tekenen.', 'var(--blue)')}{arrow}
        {card(has('uitgever') ? 'Hoofduitgever “Vertrouw Mij Maar”' : 'Hoofduitgever', has('uitgever') ? 'Staat niet op de lijst van je browser.' : 'Staat op de lijst van je browser.', has('uitgever') ? 'var(--red)' : 'var(--blue)')}
      </div>
      <div style={{ display: 'grid', gap: 4, margin: '12px 0' }}>{checks.map(([q, good, why]) => <div key={q} style={{ fontSize: 14, padding: '4px 10px', borderLeft: `5px solid ${good ? 'var(--ok)' : 'var(--red)'}`, background: 'var(--paper)', borderRadius: 8 }}>{good ? '✓' : '✗'} {q}{!good && <b style={{ color: 'var(--red)' }}> {why}</b>}</div>)}</div>
      <div className="readout" aria-live="polite"><span>{ok ? <b className="bl">Slotje. De verbinding is veilig.</b> : <b className="r">Waarschuwing! Deze site is niet te vertrouwen.</b>}</span></div>
      <div className="seg">{FLAWS.map((f) => <button key={f.v} aria-pressed={has(f.v)} onClick={() => setBad((b) => (b.includes(f.v) ? b.filter((v) => v !== f.v) : [...b, f.v]))}>{f.label}</button>)}</div>
    </Frame>
  );
}

/** Wat ziet iemand die onderweg meekijkt? */
export function Eavesdrop() {
  const [safe, setSafe] = useState(0);
  const rows: [string, string, string][] = [
    ['van wie, naar wie', '198.51.100.4 → 203.0.113.7', '198.51.100.4 → 203.0.113.7'],
    ['welke site', 'mijnbank.nl', 'mijnbank.nl (meestal)'],
    ['welke pagina', '/rekening/overzicht', '█████████'],
    ['wat je typt', 'pincode=4711', '█████████'],
    ['het antwoord', 'Saldo: 312,50 euro', '█████████'],
    ['hoeveel en wanneer', '4 kB om 21:07', 'ongeveer 4 kB om 21:07'],
  ];
  return (
    <Frame caption="Alles wat je verstuurt, komt langs tientallen apparaten van onbekenden. Dit kunnen die zien.">
      <Seg options={[{ v: 0, label: 'http (open)' }, { v: 1, label: 'https (met slot)' }]} value={safe} onChange={setSafe} />
      <div style={{ display: 'grid', gap: 4, marginTop: 10 }}>{rows.map(([k, a, b]) => { const v = safe ? b : a, hid = v.startsWith('█'); return <div key={k} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2px 10px', padding: '6px 10px', borderRadius: 8, background: 'var(--paper)', borderLeft: `5px solid ${hid ? 'var(--ok)' : 'var(--red)'}`, fontSize: 14 }}><span style={{ color: 'var(--ink-2)' }}>{k}</span><b style={{ fontFamily: 'var(--mono)', fontSize: 13 }}>{v}</b></div>; })}</div>
    </Frame>
  );
}
