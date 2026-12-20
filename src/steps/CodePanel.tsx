import { lazy, Suspense, useEffect, useState } from 'react';
import type { CodeTest } from '../types';
import { run, onPyStatus, warmPython, type PyStatus, type RunResult } from '../lib/runner';
import { IconPlay, IconReset, IconCheckCircle, IconAlert } from '../components/Icons';

const CodeEditor = lazy(() => import('../components/CodeEditor'));

export function PyBadge() {
  const [s, setS] = useState<PyStatus>('idle');
  useEffect(() => onPyStatus(setS), []);
  const label = { idle: 'Python slaapt', loading: 'Python laden…', ready: 'Python klaar', error: 'Python niet beschikbaar' }[s];
  return <span className={'py-status ' + s}><i />{label}</span>;
}

export function CodePanel({
  lang, code, onCode, tests = [], starter, solution, onResult, runLabel = 'Uitvoeren', minHeight = 160, locked = false,
}: {
  lang: 'python' | 'javascript';
  code: string;
  onCode: (s: string) => void;
  tests?: CodeTest[];
  starter?: string;
  solution?: string;
  onResult?: (r: RunResult) => void;
  runLabel?: string;
  minHeight?: number;
  locked?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<RunResult | null>(null);
  const [showSol, setShowSol] = useState(false);

  useEffect(() => {
    if (lang === 'python') void warmPython();
  }, [lang]);

  const go = async () => {
    setBusy(true);
    const r = await run(lang, code, tests);
    setRes(r);
    setBusy(false);
    onResult?.(r);
  };

  return (
    <div>
      <div className="code-box">
        <div className="code-head">
          <span>{lang === 'python' ? 'Python' : 'JavaScript'} {lang === 'python' && <>· <PyBadge /></>}</span>
          <span className="tools">
            {starter !== undefined && !locked && <button onClick={() => { onCode(starter); setRes(null); }} title="Begincode terugzetten"><IconReset width={16} height={16} style={{ verticalAlign: -3 }} /> Reset</button>}
            {solution !== undefined && res && !res.ok && !locked && (
              <button onClick={() => { setShowSol(true); onCode(solution); }}>Oplossing</button>
            )}
          </span>
        </div>
        <Suspense fallback={<div className="editor"><textarea value={code} onChange={(e) => onCode(e.target.value)} spellCheck={false} aria-label="Code" /></div>}>
          <CodeEditor value={code} onChange={onCode} lang={lang} minHeight={minHeight} readOnly={locked} />
        </Suspense>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button className="btn small" onClick={go} disabled={busy || locked}><IconPlay /> {busy ? 'Bezig…' : runLabel}</button>
        {res && <span className="tiny muted">{res.ms} ms</span>}
        {showSol && <span className="tiny muted">Oplossing ingevuld — lees hem goed en voer hem uit.</span>}
      </div>
      {res && (res.output || res.error) && (
        <div className="console" role="log">
          {res.output && <div>{res.output}</div>}
          {res.error && <div className="err">{res.error}</div>}
        </div>
      )}
      {res && res.tests.length > 0 && (
        <div className="tests">
          {res.tests.map((t, i) => (
            <div key={i} className={'test ' + (t.ok ? 'ok' : 'bad')}>
              {t.ok ? <IconCheckCircle /> : <IconAlert />}
              <span>{t.name}{!t.ok && t.msg && <span className="m">{t.msg}</span>}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
