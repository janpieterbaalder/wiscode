import { useMemo, useState } from 'react';
import { CodePanel } from '../steps/CodePanel';
import { Axes, fnPath, scale, Seg, Slider, useWidth } from '../widgets/kit';
import { parse, freeVars, compile1 } from '../lib/expr';
import { TopBar } from './Home';

const EXAMPLES: Record<'python' | 'javascript', { label: string; code: string }[]> = {
  python: [
    { label: 'Priemgetallen', code: `def is_priem(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\nprint([n for n in range(100) if is_priem(n)])\n` },
    { label: 'Collatz', code: `def collatz(n):\n    stappen = [n]\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        stappen.append(n)\n    return stappen\n\nreeks = collatz(27)\nprint(len(reeks) - 1, "stappen, hoogste waarde", max(reeks))\n` },
    { label: 'Pi met Monte Carlo', code: `import random\n\nN = 200_000\nbinnen = sum(1 for _ in range(N) if random.random()**2 + random.random()**2 <= 1)\nprint("π ≈", 4 * binnen / N)\n` },
    { label: 'RSA in 10 regels', code: `p, q = 61, 53\nn = p * q\nphi = (p - 1) * (q - 1)\ne = 17\nd = pow(e, -1, phi)       # modulaire inverse\n\nbericht = 65\ncijfer = pow(bericht, e, n)\nterug = pow(cijfer, d, n)\nprint(f"n={n}, d={d}, versleuteld={cijfer}, ontsleuteld={terug}")\n` },
    { label: 'Fractie-benadering', code: `from fractions import Fraction\nimport math\n\nfor maxnoemer in [10, 100, 1000, 100000]:\n    f = Fraction(math.pi).limit_denominator(maxnoemer)\n    print(f, float(f), abs(float(f) - math.pi))\n` },
  ],
  javascript: [
    { label: 'Fibonacci (BigInt)', code: `function fib(n) {\n  let a = 0n, b = 1n;\n  for (let i = 0; i < n; i++) [a, b] = [b, a + b];\n  return a;\n}\nconsole.log(fib(100).toString());\n` },
    { label: 'Floating point', code: `console.log(0.1 + 0.2);\nconsole.log(0.1 + 0.2 === 0.3);\nconsole.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);\nconsole.log(2 ** 53, 2 ** 53 + 1);\n` },
    { label: 'Hogere-ordefuncties', code: `const getallen = Array.from({ length: 10 }, (_, i) => i + 1);\nconst kwadraten = getallen.map((x) => x * x);\nconst even = kwadraten.filter((x) => x % 2 === 0);\nconst som = even.reduce((a, b) => a + b, 0);\nconsole.log(kwadraten, even, som);\n` },
  ],
};

export function Lab() {
  const [lang, setLang] = useState<'python' | 'javascript'>('python');
  const [code, setCode] = useState(EXAMPLES.python[0].code);
  return (
    <>
      <TopBar />
      <div className="wrap">
        <div className="page-head">
          <h1>Lab</h1>
          <p>Vrij experimenteren. Draai Python of JavaScript in je browser, en plot functies met schuifjes voor elke parameter.</p>
        </div>
        <div className="lab-grid">
          <section className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              <h3>Code</h3>
              <Seg options={[{ v: 'python', label: 'Python' }, { v: 'javascript', label: 'JavaScript' }]} value={lang} onChange={(v) => { setLang(v); setCode(EXAMPLES[v][0].code); }} />
            </div>
            <div className="seg" style={{ paddingTop: 0, marginBottom: 10 }}>
              {EXAMPLES[lang].map((e) => <button key={e.label} onClick={() => setCode(e.code)}>{e.label}</button>)}
            </div>
            <CodePanel key={lang} lang={lang} code={code} onCode={setCode} minHeight={240} />
          </section>
          <section className="panel">
            <h3 style={{ marginBottom: 10 }}>Functieplotter</h3>
            <Plotter />
          </section>
        </div>
      </div>
    </>
  );
}

function Plotter() {
  const [ref, w] = useWidth<HTMLDivElement>();
  const [fns, setFns] = useState(['a*sin(b*x)', 'x^2/4 - 1', '']);
  const [vals, setVals] = useState<Record<string, number>>({ a: 1.5, b: 1 });
  const [range, setRange] = useState(6);
  const params = useMemo(() => {
    const set = new Set<string>();
    for (const f of fns) {
      if (!f.trim()) continue;
      try { freeVars(parse(f, ['x', 'a', 'b', 'c', 'k', 'n'])).forEach((v) => v !== 'x' && set.add(v)); } catch { /* ongeldige invoer */ }
    }
    return [...set].sort();
  }, [fns]);
  const h = Math.round(Math.min(460, Math.max(260, w * 0.7)));
  const aspect = h / w;
  const sx = scale([-range, range], [4, w - 4]), sy = scale([-range * aspect, range * aspect], [h - 4, 4]);
  const cls = ['f1', 'f2', 'f3'];
  const env = Object.fromEntries(params.map((p) => [p, vals[p] ?? 1]));
  return (
    <div>
      {fns.map((f, i) => (
        <div className="field" key={i} style={{ marginBottom: 8 }}>
          <label htmlFor={'fn' + i} style={{ color: ['var(--red)', 'var(--blue)', 'var(--ink)'][i] }}>f{i + 1}(x) =</label>
          <input id={'fn' + i} className="input" value={f} placeholder="bijv. exp(-x^2)" onChange={(e) => setFns((s) => s.map((v, k) => (k === i ? e.target.value : v)))} autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        </div>
      ))}
      <div className="widget" style={{ marginTop: 8 }} ref={ref}>
        <svg className="fig" width={w} height={h} role="img" aria-label="Plot">
          <Axes sx={sx} sy={sy} />
          {fns.map((f, i) => {
            if (!f.trim()) return null;
            const fx = compile1(f, 'x', env);
            return fx ? <path key={i} className={cls[i]} style={i === 2 ? { strokeDasharray: 'none' } : undefined} d={fnPath(fx, sx, sy, 600)} /> : null;
          })}
        </svg>
      </div>
      <div className="controls">
        {params.map((p) => <Slider key={p} id={'lab-' + p} label={p} value={vals[p] ?? 1} min={-5} max={5} step={0.01} onChange={(v) => setVals((s) => ({ ...s, [p]: v }))} />)}
        <Slider id="lab-range" label="bereik" value={range} min={1} max={30} step={0.5} onChange={setRange} />
      </div>
      <p className="muted tiny" style={{ marginTop: 8 }}>Functies: sin cos tan exp ln log sqrt abs floor … · constanten pi en e · letters a, b, c, k, n worden schuifjes.</p>
    </div>
  );
}
