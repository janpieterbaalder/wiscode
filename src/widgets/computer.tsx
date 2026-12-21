import { useState } from 'react';
import { Seg, Frame } from './kit';

const box = (on: boolean, accent = false): React.CSSProperties => ({
  minWidth: 0, height: 52, borderRadius: 10, border: 0, cursor: 'pointer',
  background: on ? (accent ? 'var(--red)' : 'var(--ink)') : 'var(--paper)',
  color: on ? (accent ? '#fff' : 'var(--paper)') : 'var(--ink-3)',
  boxShadow: on ? 'none' : 'inset 0 0 0 1.5px var(--line)',
  font: '700 20px var(--mono)',
});

/** Bits aan- en uitzetten: unsigned en two's complement. */
export function Bits({ n = 8, signed0 = false, start = 0b01011001 }: { n?: number; signed0?: boolean; start?: number }) {
  const [bits, setBits] = useState<number[]>(() => Array.from({ length: n }, (_, i) => (start >> (n - 1 - i)) & 1));
  const [signed, setSigned] = useState(signed0);
  const unsigned = bits.reduce((a, b) => a * 2 + b, 0);
  const value = signed && bits[0] ? unsigned - 2 ** n : unsigned;
  const hex = unsigned.toString(16).toUpperCase().padStart(Math.ceil(n / 4), '0');
  const flip = (i: number) => setBits((b) => b.map((v, k) => (k === i ? 1 - v : v)));
  const set = (v: number) => { const u = ((v % 2 ** n) + 2 ** n) % 2 ** n; setBits(Array.from({ length: n }, (_, i) => Math.floor(u / 2 ** (n - 1 - i)) % 2)); };
  return (
    <Frame caption={signed ? `Two's complement: het linkerbit telt als −${2 ** (n - 1)} in plaats van +${2 ** (n - 1)}.` : 'Tik op een bit om het om te zetten.'}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, gap: 5 }}>
        {bits.map((b, i) => <button key={i} style={box(!!b, signed && i === 0)} onClick={() => flip(i)} aria-label={`bit ${n - 1 - i}`}>{b}</button>)}
        {bits.map((_, i) => <div key={'w' + i} style={{ textAlign: 'center', font: '12px var(--mono)', color: signed && i === 0 ? 'var(--red)' : 'var(--ink-3)' }}>{signed && i === 0 ? '−' : ''}{2 ** (n - 1 - i)}</div>)}
      </div>
      <div className="readout" style={{ fontSize: 16 }}>
        <span>decimaal <b style={{ fontSize: 22 }}>{value}</b></span>
        <span>hex <b>0x{hex}</b></span>
        <span>bereik <b>{signed ? `${-(2 ** (n - 1))} … ${2 ** (n - 1) - 1}` : `0 … ${2 ** n - 1}`}</b></span>
      </div>
      <div className="seg">
        <button onClick={() => set(value + 1)}>+1</button>
        <button onClick={() => set(value - 1)}>−1</button>
        <button onClick={() => setBits((b) => [...b.slice(1), 0])}>&lt;&lt; 1 (×2)</button>
        <button onClick={() => setBits((b) => b.map((v) => 1 - v))}>Alles omkeren</button>
        <button onClick={() => set(0)}>Nul</button>
      </div>
      <Seg options={[{ v: 0, label: 'Zonder teken' }, { v: 1, label: "Two's complement" }]} value={signed ? 1 : 0} onChange={(v) => setSigned(v === 1)} />
    </Frame>
  );
}

/** IEEE-754 dubbele precisie (64 bit) uit elkaar gehaald. */
export function FloatBits({ start = '0.1' }: { start?: string }) {
  const [txt, setTxt] = useState(start);
  const v = Number(txt.replace(',', '.'));
  const buf = new DataView(new ArrayBuffer(8));
  buf.setFloat64(0, Number.isNaN(v) ? NaN : v);
  let bits = '';
  for (let i = 0; i < 8; i++) bits += buf.getUint8(i).toString(2).padStart(8, '0');
  const sign = bits[0], exp = bits.slice(1, 12), man = bits.slice(12);
  const e = parseInt(exp, 2);
  const exact = Number.isFinite(v) ? toExactDecimal(v) : String(v);
  return (
    <Frame caption="Een double bestaat uit 1 tekenbit, 11 exponentbits en 52 bits mantisse: (−1)ˢ × 1.m × 2^(e−1023).">
      <div className="field" style={{ marginBottom: 8 }}>
        <label htmlFor="flt-in">Getal</label>
        <input id="flt-in" className="input" value={txt} onChange={(e) => setTxt(e.target.value)} inputMode="decimal" />
      </div>
      <div style={{ font: '13px/1.9 var(--mono)', overflowWrap: 'anywhere', wordBreak: 'break-all' }}>
        <span style={{ background: 'var(--red)', color: '#fff', padding: '2px 3px', borderRadius: 4 }}>{sign}</span>{' '}
        <span style={{ background: 'var(--blue-soft)', color: 'var(--blue)', padding: '2px 3px', borderRadius: 4 }}>{exp}</span>{' '}
        <span style={{ background: 'var(--paper)', padding: '2px 3px', borderRadius: 4 }}>{man}</span>
      </div>
      <div className="readout" style={{ display: 'grid', gap: 4 }}>
        <span>teken <b>{sign === '1' ? '−' : '+'}</b> · exponent <b>{e} − 1023 = {e - 1023}</b></span>
        <span>exact opgeslagen waarde:</span>
        <b style={{ fontSize: 13, overflowWrap: 'anywhere' }}>{exact}</b>
      </div>
      <div className="seg">
        {['0.1', '0.5', '0.1+0.2', '1e16', '9007199254740993', '-2.75'].map((s) => <button key={s} onClick={() => setTxt(s === '0.1+0.2' ? String(0.1 + 0.2) : s)}>{s}</button>)}
      </div>
    </Frame>
  );
}

/** Exacte decimale weergave van een double (via BigInt). */
function toExactDecimal(v: number): string {
  if (v === 0) return '0';
  const buf = new DataView(new ArrayBuffer(8));
  buf.setFloat64(0, v);
  const hi = buf.getUint32(0), lo = buf.getUint32(4);
  const sign = hi >>> 31 ? '-' : '';
  const e = (hi >>> 20) & 0x7ff;
  let m = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
  let exp: number;
  if (e === 0) exp = -1074; else { m |= 1n << 52n; exp = e - 1075; }
  if (exp >= 0) return sign + (m << BigInt(exp)).toString();
  // m / 2^-exp = m * 5^-exp / 10^-exp
  const k = -exp;
  const digits = (m * 5n ** BigInt(k)).toString().padStart(k + 1, '0');
  const intPart = digits.slice(0, digits.length - k), frac = digits.slice(digits.length - k).replace(/0+$/, '');
  return sign + intPart + (frac ? '.' + frac : '');
}

const GATES: Record<string, (a: number, b: number) => number> = {
  AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b),
};

/** Logische poorten en een halve opteller. */
export function Gates({ mode0 = 'gate' }: { mode0?: 'gate' | 'adder' }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [g, setG] = useState('AND');
  const [mode, setMode] = useState(mode0);
  const out = GATES[g](a, b);
  const sum = a ^ b, carry = a & b;
  const wire = (on: number) => (on ? 'var(--red)' : 'var(--ink-3)');
  return (
    <Frame caption={mode === 'gate' ? 'Tik op de ingangen A en B.' : 'Een halve opteller telt twee bits op: XOR geeft de som, AND de overdracht.'}>
      <svg className="fig" viewBox="0 0 340 170" role="img" aria-label="Logische schakeling" style={{ maxHeight: 280 }}>
        <g style={{ cursor: 'pointer' }} onClick={() => setA(1 - a)}><rect x="8" y="30" width="44" height="34" rx="8" fill={a ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" /><text x="30" y="52" textAnchor="middle" style={{ fill: a ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: 15 }}>A={a}</text></g>
        <g style={{ cursor: 'pointer' }} onClick={() => setB(1 - b)}><rect x="8" y="106" width="44" height="34" rx="8" fill={b ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" /><text x="30" y="128" textAnchor="middle" style={{ fill: b ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: 15 }}>B={b}</text></g>
        {mode === 'gate' ? (<>
          <path d="M52 47h40v18h38" stroke={wire(a)} strokeWidth="2.5" fill="none" />
          <path d="M52 123h40v-18h38" stroke={wire(b)} strokeWidth="2.5" fill="none" />
          <rect x="130" y="50" width="90" height="70" rx="14" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
          <text x="175" y="91" textAnchor="middle" style={{ fontWeight: 800, fontSize: 17, fill: 'var(--ink)' }}>{g}</text>
          <path d="M220 85h60" stroke={wire(out)} strokeWidth="3" />
          <circle cx="300" cy="85" r="20" fill={out ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" />
          <text x="300" y="91" textAnchor="middle" style={{ fill: out ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: 16 }}>{out}</text>
        </>) : (<>
          <path d="M52 47h30v-14h58M82 47v80h58" stroke={wire(a)} strokeWidth="2.5" fill="none" />
          <path d="M52 123h20v-80h68M72 123v14h68" stroke={wire(b)} strokeWidth="2.5" fill="none" />
          <rect x="140" y="20" width="76" height="40" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" /><text x="178" y="45" textAnchor="middle" style={{ fontWeight: 800, fill: 'var(--ink)' }}>XOR</text>
          <rect x="140" y="112" width="76" height="40" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" /><text x="178" y="137" textAnchor="middle" style={{ fontWeight: 800, fill: 'var(--ink)' }}>AND</text>
          <path d="M216 40h50M216 132h50" stroke="var(--ink-3)" strokeWidth="1" />
          <path d="M216 40h50" stroke={wire(sum)} strokeWidth="3" /><path d="M216 132h50" stroke={wire(carry)} strokeWidth="3" />
          <circle cx="290" cy="40" r="18" fill={sum ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x="290" y="46" textAnchor="middle" style={{ fill: sum ? '#fff' : 'var(--ink)', fontWeight: 800 }}>{sum}</text>
          <circle cx="290" cy="132" r="18" fill={carry ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x="290" y="138" textAnchor="middle" style={{ fill: carry ? '#fff' : 'var(--ink)', fontWeight: 800 }}>{carry}</text>
          <text x="290" y="74" textAnchor="middle">som</text><text x="290" y="166" textAnchor="middle">carry</text>
        </>)}
      </svg>
      {mode === 'gate' && (
        <div className="readout" style={{ fontFamily: 'var(--mono)' }}>
          {[[0, 0], [0, 1], [1, 0], [1, 1]].map(([x, y]) => <span key={`${x}${y}`} style={{ fontWeight: x === a && y === b ? 800 : 400, color: x === a && y === b ? 'var(--ink)' : undefined }}>{x}{y} → {GATES[g](x, y)}</span>)}
        </div>
      )}
      {mode === 'adder' && <div className="readout"><span>{a} + {b} = <b>{carry}{sum}</b> (binair) = <b>{a + b}</b></span></div>}
      {mode === 'gate' && <Seg options={Object.keys(GATES).map((k) => ({ v: k, label: k }))} value={g} onChange={setG} />}
      <Seg options={[{ v: 'gate', label: 'Eén poort' }, { v: 'adder', label: 'Halve opteller' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- geheugen: latch, flipflop, register ----------

const nor = (a: number, b: number) => 1 - (a | b);
function settle(s: number, r: number, q: number): [number, number] {
  let qb = 1 - q;
  for (let i = 0; i < 4; i++) { q = nor(r, qb); qb = nor(s, q); }
  return [q, qb];
}

/** SR-latch van twee NOR-poorten, een D-latch en een 4-bitsregister met klok. */
export function Latch({ mode0 = 'sr' }: { mode0?: 'sr' | 'd' | 'register' }) {
  const [mode, setMode] = useState(mode0);
  const [s, setS] = useState(0);
  const [r, setR] = useState(0);
  const [d, setD] = useState(1);
  const [c, setC] = useState(0);
  const [q, setQ] = useState(0);
  const [dr, setDr] = useState([0, 1, 0, 1]);
  const [qr, setQr] = useState([0, 0, 1, 1]);
  const [ticks, setTicks] = useState(0);
  const S = mode === 'd' ? d & c : s, R = mode === 'd' ? (1 - d) & c : r;
  const [qq, qb] = settle(S, R, q);
  const apply = (ns: number, nr: number) => setQ(settle(ns, nr, q)[0]);
  const W = (v: number) => (v ? 'var(--red)' : 'var(--ink-3)');
  const num = (bits: number[]) => bits.reduce((a, b) => 2 * a + b, 0);
  const input = (label: string, v: number, y: number, onClick?: () => void) => (
    <g style={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      <rect x="8" y={y} width="50" height="32" rx="8" fill={v ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" strokeDasharray={onClick ? undefined : '3 3'} />
      <text x="33" y={y + 21} textAnchor="middle" style={{ fill: v ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: 15 }}>{label}={v}</text>
    </g>
  );
  const out = (cy: number, v: number) => <g><circle cx="300" cy={cy} r="18" fill={v ? 'var(--red)' : 'var(--paper)'} stroke="var(--ink)" strokeWidth="2" /><text x="300" y={cy + 6} textAnchor="middle" style={{ fill: v ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: 16 }}>{v}</text></g>;
  let status: string;
  if (mode === 'd') status = c ? `C = 1: Q volgt D, dus Q = ${qq}` : `C = 0: Q blijft ${qq}, wat D ook doet`;
  else if (S && R) status = 'S = R = 1: beide uitgangen 0. Dat is de verboden toestand.';
  else if (S) status = 'S = 1 (set): Q wordt 1.';
  else if (R) status = 'R = 1 (reset): Q wordt 0.';
  else status = `S = R = 0: Q blijft ${qq}. De schakeling onthoudt.`;
  const caption = mode === 'sr' ? 'Twee NOR-poorten die elkaars uitgang terugkrijgen. Tik op R (reset) en S (set).'
    : mode === 'd' ? 'Een D-latch: dezelfde schakeling, maar S en R worden gemaakt uit D en C. Zolang C = 1 volgt Q de ingang D.'
    : 'Vier flipflops met één klok. Zet de bits van D en laat de klok tikken: pas dan nemen ze de waarde over.';
  return (
    <Frame caption={caption}>
      {mode !== 'register' ? (<>
        <svg className="fig" viewBox="0 0 340 190" role="img" aria-label={`Latch met Q = ${qq}`} style={{ maxHeight: 300 }}>
          {input('R', R, 22, mode === 'sr' ? () => { const v = 1 - r; setR(v); apply(s, v); } : undefined)}
          {input('S', S, 136, mode === 'sr' ? () => { const v = 1 - s; setS(v); apply(v, r); } : undefined)}
          <path d="M58 38H130" stroke={W(R)} strokeWidth="2.5" fill="none" />
          <path d="M58 152H130" stroke={W(S)} strokeWidth="2.5" fill="none" />
          <path d="M235 50V90L115 108V128H130" stroke={W(qq)} strokeWidth="2" fill="none" />
          <path d="M250 140V100L105 82V62H130" stroke={W(qb)} strokeWidth="2" fill="none" />
          <rect x="130" y="25" width="70" height="50" rx="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
          <text x="165" y="55" textAnchor="middle" style={{ fontWeight: 800, fontSize: 15, fill: 'var(--ink)' }}>NOR</text>
          <rect x="130" y="115" width="70" height="50" rx="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
          <text x="165" y="145" textAnchor="middle" style={{ fontWeight: 800, fontSize: 15, fill: 'var(--ink)' }}>NOR</text>
          <path d="M200 50H282" stroke={W(qq)} strokeWidth="3" />
          <path d="M200 140H282" stroke={W(qb)} strokeWidth="3" />
          <circle cx="235" cy="50" r="4" fill={W(qq)} /><circle cx="250" cy="140" r="4" fill={W(qb)} />
          {out(50, qq)}{out(140, qb)}
          <text x="300" y="22" textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fill: 'var(--ink)' }}>Q</text>
          <text x="300" y="176" textAnchor="middle" style={{ fontSize: 12, fontWeight: 700, fill: 'var(--ink)' }}>niet Q</text>
        </svg>
        {mode === 'd' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '4px 4px 0' }}>
            <button style={box(d === 1)} onClick={() => { const v = 1 - d; setD(v); apply(v & c, (1 - v) & c); }} aria-label={`D is ${d}`}>D = {d}</button>
            <button style={box(c === 1, true)} onClick={() => { const v = 1 - c; setC(v); apply(d & v, (1 - d) & v); }} aria-label={`C is ${c}`}>C = {c}</button>
          </div>
        )}
        <div className="readout">
          <span style={{ color: S && R ? 'var(--red)' : undefined }}>{status}</span>
          {mode === 'd' && <span>S = D AND C = {S} · R = (NOT D) AND C = {R}</span>}
        </div>
      </>) : (<>
        <div style={{ display: 'grid', gap: 8, padding: '4px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)' }}>ingang D (tik om te wisselen)</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {dr.map((v, i) => <button key={i} style={box(v === 1)} aria-label={`D-bit ${i + 1} is ${v}`} onClick={() => setDr(dr.map((x, j) => (j === i ? 1 - x : x)))}>{v}</button>)}
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-2)', marginTop: 4 }}>opgeslagen Q</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {qr.map((v, i) => <div key={i} style={{ ...box(v === 1, true), display: 'grid', placeItems: 'center', cursor: 'default' }}>{v}</div>)}
          </div>
        </div>
        <div className="readout">
          <span>D = <b>{dr.join('')}</b> = {num(dr)}</span>
          <span>Q = <b className="r">{qr.join('')}</b> = {num(qr)}</span>
          <span>klok getikt: <b>{ticks}</b> keer</span>
        </div>
        <div className="seg"><button onClick={() => { setQr(dr.slice()); setTicks(ticks + 1); }}>Klok tikt ↑</button></div>
      </>)}
      <Seg options={[{ v: 'sr', label: 'SR-latch' }, { v: 'd', label: 'D-latch' }, { v: 'register', label: 'Register' }]} value={mode} onChange={setMode} />
    </Frame>
  );
}

// ---------- een mini-processor ----------

type Ins = (string | number)[];
const PROGS: Record<string, { label: string; code: Ins[] }> = {
  optellen: { label: '2 + 3', code: [['LOAD', 'A', 2], ['LOAD', 'B', 3], ['ADD', 'A', 'B'], ['OUT', 'A'], ['HALT']] },
  aftellen: { label: 'Aftellen', code: [['LOAD', 'A', 5], ['OUT', 'A'], ['SUB', 'A', 1], ['JZ', 'A', 5], ['JUMP', 1], ['HALT']] },
  keer: { label: '4 × 3', code: [['LOAD', 'A', 0], ['LOAD', 'C', 3], ['ADD', 'A', 4], ['SUB', 'C', 1], ['JZ', 'C', 6], ['JUMP', 2], ['OUT', 'A'], ['HALT']] },
};
type Cpu = { pc: number; reg: Record<string, number>; out: number[]; phase: 0 | 1 | 2; ir: Ins | null; halted: boolean; count: number; msg: string };
const cpu0 = (): Cpu => ({ pc: 0, reg: { A: 0, B: 0, C: 0 }, out: [], phase: 0, ir: null, halted: false, count: 0, msg: 'Druk op "Volgende fase" om de eerste instructie op te halen.' });
const insText = (i: Ins) => i.join(' ');
function describe(i: Ins): string {
  const [op, x, y] = i;
  if (op === 'LOAD') return `zet ${y} in register ${x}`;
  if (op === 'ADD') return `tel ${y} op bij ${x}`;
  if (op === 'SUB') return `trek ${y} af van ${x}`;
  if (op === 'JUMP') return `ga verder bij instructie ${x}`;
  if (op === 'JZ') return `als ${x} nul is, ga verder bij instructie ${y}`;
  if (op === 'OUT') return `laat ${x} zien`;
  return 'stop';
}
function phaseStep(m: Cpu, code: Ins[]): Cpu {
  if (m.halted) return m;
  if (m.phase === 0) {
    if (m.pc >= code.length) return { ...m, halted: true, msg: 'Het programma is op.' };
    const ir = code[m.pc];
    return { ...m, ir, pc: m.pc + 1, phase: 1, msg: `Ophalen: lees instructie ${m.pc} (${insText(ir)}). De programmateller gaat naar ${m.pc + 1}.` };
  }
  const ir = m.ir!;
  if (m.phase === 1) return { ...m, phase: 2, msg: `Ontcijferen: ${insText(ir)} betekent: ${describe(ir)}.` };
  const [op, x, y] = ir;
  const reg = { ...m.reg };
  const val = (v: string | number) => (typeof v === 'number' ? v : reg[v]);
  let pc = m.pc, out = m.out, halted = false, msg: string;
  if (op === 'LOAD') { reg[x as string] = y as number; msg = `${x} wordt ${y}.`; }
  else if (op === 'ADD' || op === 'SUB') {
    const a = reg[x as string], b = val(y);
    reg[x as string] = op === 'ADD' ? a + b : a - b;
    msg = `De ALU rekent ${a} ${op === 'ADD' ? '+' : '−'} ${b} = ${reg[x as string]}. Dat komt in ${x}.`;
  } else if (op === 'JUMP') { pc = x as number; msg = `De programmateller wordt ${x}.`; }
  else if (op === 'JZ') {
    if (reg[x as string] === 0) { pc = y as number; msg = `${x} is 0, dus de programmateller wordt ${y}.`; }
    else msg = `${x} is ${reg[x as string]}, niet 0. Er gebeurt niets.`;
  } else if (op === 'OUT') { out = [...out, reg[x as string]]; msg = `Uitvoer: ${reg[x as string]}.`; }
  else { halted = true; msg = 'De processor stopt.'; }
  return { ...m, reg, pc, out, halted, phase: 0, count: m.count + 1, msg: `Uitvoeren: ${msg}` };
}

/** Een mini-processor met drie registers: ophalen, ontcijferen, uitvoeren. */
export function MiniCpu({ prog0 = 'optellen' }: { prog0?: string }) {
  const [key, setKey] = useState(prog0);
  const [m, setM] = useState<Cpu>(cpu0);
  const code = (PROGS[key] ?? PROGS.optellen).code;
  const next = () => setM((v) => phaseStep(v, code));
  const whole = () => setM((v) => { let w = phaseStep(v, code); while (w.phase !== 0 && !w.halted) w = phaseStep(w, code); return w; });
  const all = () => setM((v) => { let w = v; for (let i = 0; i < 2000 && !w.halted; i++) w = phaseStep(w, code); return w; });
  const current = m.phase === 0 ? m.pc : m.pc - 1;
  const phases = ['Ophalen', 'Ontcijferen', 'Uitvoeren'];
  const cell: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', borderRadius: 8, background: 'var(--paper)', boxShadow: 'inset 0 0 0 1.5px var(--line)', font: '700 15px var(--mono)' };
  return (
    <Frame caption="Links het programma in het geheugen, rechts de registers. De pijl wijst de instructie aan waar de programmateller (PC) staat.">
      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 10, padding: 4 }}>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, font: '13.5px/1.55 var(--mono)' }} aria-label="Programma">
          {code.map((ins, i) => {
            const on = i === current && !m.halted;
            return (
              <li key={i} style={{ display: 'flex', gap: 6, padding: '1px 6px', borderRadius: 6, background: on ? (m.phase === 0 ? 'var(--blue-fill)' : 'var(--red-fill)') : 'transparent', fontWeight: on ? 700 : 400 }}>
                <span style={{ color: 'var(--ink-3)', width: 14, textAlign: 'right' }}>{i}</span>
                <span style={{ width: 12, color: 'var(--red)' }}>{on ? '▶' : ''}</span>
                <span>{insText(ins)}</span>
              </li>
            );
          })}
        </ol>
        <div style={{ display: 'grid', gap: 6, alignContent: 'start' }}>
          {(['A', 'B', 'C'] as const).map((r) => <div key={r} style={cell}><span style={{ color: 'var(--ink-3)' }}>{r}</span><span>{m.reg[r]}</span></div>)}
          <div style={{ ...cell, boxShadow: 'inset 0 0 0 1.5px var(--blue)' }}><span style={{ color: 'var(--blue)' }}>PC</span><span>{m.pc}</span></div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '8px 4px 0', flexWrap: 'wrap' }} aria-label="Fase">
        {phases.map((p, i) => <span key={p} style={{ padding: '3px 10px', borderRadius: 12, fontSize: 13, fontWeight: 700, background: !m.halted && m.phase === i ? 'var(--ink)' : 'var(--paper)', color: !m.halted && m.phase === i ? 'var(--paper)' : 'var(--ink-3)', boxShadow: 'inset 0 0 0 1.5px var(--line)' }}>{i + 1}. {p}</span>)}
      </div>
      <div className="readout" style={{ display: 'grid', gap: 4 }} aria-live="polite">
        <span>{m.msg}</span>
        <span>uitvoer: <b className="r">{m.out.length ? m.out.join(', ') : '–'}</b> · instructies uitgevoerd: <b>{m.count}</b></span>
      </div>
      <div className="seg">
        <button onClick={next} disabled={m.halted}>Volgende fase</button>
        <button onClick={whole} disabled={m.halted}>Hele instructie</button>
        <button onClick={all} disabled={m.halted}>Tot HALT</button>
        <button onClick={() => setM(cpu0())}>Opnieuw</button>
      </div>
      <Seg options={Object.entries(PROGS).map(([v, p]) => ({ v, label: p.label }))} value={key} onChange={(v) => { setKey(v); setM(cpu0()); }} />
    </Frame>
  );
}

// ---------- tekst en UTF-8 ----------

function prefixLen(b: number) {
  if (b < 0x80) return 1;
  if ((b & 0xc0) === 0x80) return 2;
  if ((b & 0xe0) === 0xc0) return 3;
  if ((b & 0xf0) === 0xe0) return 4;
  return 5;
}

/** Van tekst naar code points en UTF-8-bytes. */
export function Utf8({ text0 = 'café' }: { text0?: string }) {
  const [t, setT] = useState(text0);
  const chars = Array.from(t);
  const enc = new TextEncoder();
  const total = enc.encode(t).length;
  const shown = chars.slice(0, 12);
  return (
    <Frame caption="Elk teken is een getal (code point). UTF-8 schrijft dat getal in 1 tot 4 bytes. Rood: de kopbits die zeggen hoeveel bytes er bij elkaar horen.">
      <div className="field" style={{ marginBottom: 8 }}>
        <label htmlFor="utf-in">Tekst</label>
        <input id="utf-in" className="input" value={t} onChange={(e) => setT(e.target.value)} autoComplete="off" spellCheck={false} />
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '0 4px' }}>
        {shown.map((ch, i) => {
          const cp = ch.codePointAt(0)!;
          const bytes = Array.from(enc.encode(ch));
          return (
            <div key={i} style={{ padding: '6px 8px', borderRadius: 10, boxShadow: 'inset 0 0 0 1.5px var(--line)', background: 'var(--paper)', minWidth: 84 }}>
              <div style={{ fontSize: 24, lineHeight: 1.2, textAlign: 'center' }}>{ch === ' ' ? '␣' : ch}</div>
              <div style={{ font: '700 12px var(--mono)', textAlign: 'center', color: 'var(--blue)' }}>U+{cp.toString(16).toUpperCase().padStart(4, '0')}</div>
              <div style={{ font: '11px var(--mono)', textAlign: 'center', color: 'var(--ink-3)' }}>= {cp}</div>
              {bytes.map((b, j) => {
                const bits = b.toString(2).padStart(8, '0'), k = prefixLen(b);
                return <div key={j} style={{ font: '12px/1.5 var(--mono)', textAlign: 'center' }}><span style={{ color: 'var(--red)', fontWeight: 700 }}>{bits.slice(0, k)}</span><span>{bits.slice(k)}</span></div>;
              })}
            </div>
          );
        })}
      </div>
      <div className="readout">
        <span><b>{chars.length}</b> {chars.length === 1 ? 'code point' : 'code points'}{chars.length > shown.length ? ` (eerste ${shown.length} getoond)` : ''}</span>
        <span><b className="r">{total}</b> bytes in UTF-8</span>
      </div>
      <div className="seg">
        {['A', 'é', '€', '😀', 'café', '👍🏽'].map((s) => <button key={s} aria-pressed={t === s} onClick={() => setT(s)}>{s}</button>)}
      </div>
    </Frame>
  );
}
