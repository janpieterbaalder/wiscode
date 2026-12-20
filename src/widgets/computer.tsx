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
