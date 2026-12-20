import { useMemo, useRef, useState } from 'react';
import type { ChoiceStep, InputStep, OrderStep } from '../types';
import { Md } from '../components/Md';
import { IconDown, IconUp, IconBulb } from '../components/Icons';
import { mathHtml } from '../lib/md';
import { dutchDecimal, parse, type Node } from '../lib/expr';

const KEYS = 'ABCDEFGH';

export function ChoiceView({ step, value, onChange, checked }: { step: ChoiceStep; value: number[]; onChange: (v: number[]) => void; checked: boolean }) {
  const toggle = (i: number) => {
    if (checked) return;
    if (step.multi) onChange(value.includes(i) ? value.filter((x) => x !== i) : [...value, i]);
    else onChange([i]);
  };
  return (
    <div>
      <div className="question"><Md src={step.question} inline /></div>
      {step.multi && <p className="muted small" style={{ marginTop: -6 }}>Kies alle juiste antwoorden.</p>}
      <div className="options" role={step.multi ? 'group' : 'radiogroup'}>
        {step.options.map((o, i) => {
          const sel = value.includes(i);
          let cls = 'opt' + (step.multi ? ' multi' : '');
          if (checked && o.correct) cls += ' right';
          else if (checked && sel && !o.correct) cls += ' wrong';
          const showWhy = checked && o.why && (sel || o.correct);
          return (
            <button key={i} className={cls} aria-pressed={sel} disabled={checked} onClick={() => toggle(i)}>
              <span className="key">{KEYS[i]}</span>
              <span style={{ flex: 1 }}>
                <Md src={o.text} inline />
                {showWhy && <span className="why"><Md src={o.why!} inline /></span>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function toTex(n: Node): string {
  const wrap = (s: string) => `\\left(${s}\\right)`;
  const prec = (m: Node): number => (m.t === 'bin' ? ({ '+': 1, '-': 1, '*': 2, '/': 3, '^': 4 } as const)[m.op] : m.t === 'un' ? 1.5 : 5);
  switch (n.t) {
    case 'num': {
      const pretty: Record<string, string> = { [String(Math.PI)]: '\\pi', [String(Math.E)]: 'e' };
      return pretty[String(n.v)] ?? String(n.v);
    }
    case 'var': return n.name.length > 1 ? `\\mathit{${n.name}}` : n.name;
    case 'un': return '-' + (prec(n.a) <= 1.5 ? wrap(toTex(n.a)) : toTex(n.a));
    case 'fact': return (prec(n.a) < 5 ? wrap(toTex(n.a)) : toTex(n.a)) + '!';
    case 'call': {
      if (n.fn === 'sqrt') return `\\sqrt{${toTex(n.args[0])}}`;
      if (n.fn === 'abs') return `\\left|${toTex(n.args[0])}\\right|`;
      const known = ['sin', 'cos', 'tan', 'ln', 'log', 'exp', 'sinh', 'cosh', 'tanh', 'min', 'max'];
      const name = known.includes(n.fn) ? `\\${n.fn}` : `\\operatorname{${n.fn}}`;
      return `${name}${wrap(n.args.map(toTex).join(', '))}`;
    }
    case 'bin': {
      const a = n.a, b = n.b;
      if (n.op === '/') return `\\frac{${toTex(a)}}{${toTex(b)}}`;
      if (n.op === '^') return `${prec(a) < 5 ? wrap(toTex(a)) : toTex(a)}^{${toTex(b)}}`;
      const p = prec(n);
      const L = prec(a) < p ? wrap(toTex(a)) : toTex(a);
      const R = prec(b) < p || (n.op === '-' && prec(b) === p) ? wrap(toTex(b)) : toTex(b);
      if (n.op === '*') {
        const implicit = (b.t === 'var' || b.t === 'call' || (b.t === 'bin' && b.op === '^' && b.a.t === 'var')) && a.t === 'num';
        return implicit ? `${L}${R}` : `${L} \\cdot ${R}`;
      }
      return `${L} ${n.op} ${R}`;
    }
  }
}

const PAD_EXPR = ['x', '^', '(', ')', '/', 'sqrt(', 'pi', 'e'];
const PAD_NUM = ['/', '^', 'sqrt(', 'pi', '(', ')'];

export function InputView({ step, value, onChange, checked, correct, onSubmit }: { step: InputStep; value: string; onChange: (v: string) => void; checked: boolean; correct: boolean; onSubmit: () => void }) {
  const [hint, setHint] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const preview = useMemo(() => {
    if (step.mode === 'text' || !value.trim()) return '';
    try {
      const n = parse(dutchDecimal(value), step.vars ?? ['x']);
      return mathHtml(toTex(n));
    } catch {
      return '';
    }
  }, [value, step.mode, step.vars]);
  const pad = step.mode === 'expr' ? [...(step.vars ?? ['x']).filter((v) => v !== 'x'), ...PAD_EXPR.filter((k) => k !== 'x' || (step.vars ?? ['x']).includes('x'))] : step.mode === 'number' ? PAD_NUM : [];
  const insert = (k: string) => {
    const el = ref.current;
    if (!el) return onChange(value + k);
    const s = el.selectionStart ?? value.length, e = el.selectionEnd ?? value.length;
    const nv = value.slice(0, s) + k + value.slice(e);
    onChange(nv);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + k.length, s + k.length); });
  };
  return (
    <div>
      <div className="question"><Md src={step.question} inline /></div>
      <form className="answer-row" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <input
          ref={ref}
          id="answer"
          className={'answer' + (checked ? (correct ? ' right' : ' wrong') : '')}
          value={value}
          disabled={checked}
          onChange={(e) => onChange(e.target.value)}
          placeholder={step.placeholder ?? (step.mode === 'expr' ? 'bijv. 3x^2 + 1' : step.mode === 'number' ? 'getal' : 'antwoord')}
          inputMode={step.mode === 'number' ? 'text' : 'text'}
          autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
          aria-label="Jouw antwoord"
        />
        {step.unit && <span className="unit">{step.unit}</span>}
      </form>
      {preview && <div className="preview" aria-live="polite" dangerouslySetInnerHTML={{ __html: preview }} />}
      {!checked && pad.length > 0 && (
        <div className="keypad" aria-label="Symbolen invoegen">
          {pad.map((k) => <button key={k} type="button" onClick={() => insert(k)}>{k.replace('sqrt(', '√').replace('pi', 'π')}</button>)}
        </div>
      )}
      {step.hint && !checked && (
        hint ? <div className="hint"><Md src={step.hint} inline /></div>
          : <button className="linkbtn" onClick={() => setHint(true)} style={{ marginTop: 10, display: 'inline-flex', gap: 6, alignItems: 'center' }}><IconBulb width={18} height={18} /> Hint</button>
      )}
    </div>
  );
}

export function OrderView({ step, value, onChange, checked }: { step: OrderStep; value: number[]; onChange: (v: number[]) => void; checked: boolean }) {
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const nv = [...value];
    [nv[i], nv[j]] = [nv[j], nv[i]];
    onChange(nv);
  };
  return (
    <div>
      <div className="question"><Md src={step.question} inline /></div>
      <ol className="order" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {value.map((orig, i) => (
          <li key={orig} className={'order-item' + (checked ? (orig === i ? ' right' : ' wrong') : '')}>
            <span className="n">{i + 1}</span>
            <span className="tx"><Md src={step.items[orig]} inline /></span>
            {!checked && (
              <span className="mv">
                <button aria-label="Omhoog" disabled={i === 0} onClick={() => move(i, -1)}><IconUp /></button>
                <button aria-label="Omlaag" disabled={i === value.length - 1} onClick={() => move(i, 1)}><IconDown /></button>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
