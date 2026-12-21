import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fullLesson, lessonById, nextLesson, useCourses } from '../content';
import type { CodeStep, Lesson, QuestionStep, Step } from '../types';
import { Md } from '../components/Md';
import { Widget } from '../widgets';
import { ChoiceView, InputView, OrderView } from '../steps/QuestionViews';
import { CodePanel } from '../steps/CodePanel';
import { IconClose, IconCheckCircle, IconAlert, IconBack, IconArrow } from '../components/Icons';
import { canCheck, grade, shuffledOrder, type Response } from '../lib/grade';
import { addXp, setState, getState, useStore, streak } from '../lib/store';
import { enrollLesson, isQuestion } from '../lib/srs';

type Status = 'idle' | 'ok' | 'bad';

interface StepState {
  r: Response;
  status: Status;
  first?: boolean; // eerste poging goed?
  code?: string;
  solved?: boolean;
  tries: number;
}

function initState(step: Step, seed: string): StepState {
  if (step.kind === 'order') return { r: shuffledOrder(step.items.length, seed), status: 'idle', tries: 0 };
  if (step.kind === 'choice') return { r: [], status: 'idle', tries: 0 };
  if (step.kind === 'input') return { r: '', status: 'idle', tries: 0 };
  if (step.kind === 'code') return { r: null, status: 'idle', code: step.starter, tries: 0 };
  return { r: null, status: 'idle', tries: 0 };
}

export function LessonPlayer({ id }: { id: string }) {
  const ref = lessonById(id);
  const { ready, error } = useCourses(ref ? [ref.course.id] : []);
  if (!ref) {
    return <div className="wrap empty"><h2>Les niet gevonden</h2><a className="btn" href="#leren">Naar het overzicht</a></div>;
  }
  if (error) {
    return (
      <div className="wrap empty">
        <h2>Les kon niet laden</h2>
        <p className="muted">Controleer je verbinding. Staat er net een nieuwe versie van Wiscode online, dan helpt herladen.</p>
        <button className="btn" onClick={() => location.reload()}>Opnieuw laden</button>
      </div>
    );
  }
  if (!ready) {
    return (
      <div className="player">
        <div className="player-top"><a className="iconbtn" href={`#cursus-${ref.course.id}`} aria-label="Les sluiten"><IconClose /></a><div className="progress" /></div>
        <div className="player-body"><p className="muted small" style={{ marginTop: 24 }}>Les laden…</p></div>
      </div>
    );
  }
  return <Player lessonId={id} lesson={fullLessonOf(id)} />;
}

function fullLessonOf(id: string): Lesson {
  const l = fullLesson(id);
  if (!l) throw new Error(`Les ${id} is niet geladen`);
  return l;
}

function Player({ lessonId, lesson }: { lessonId: string; lesson: Lesson }) {
  const { course } = lessonById(lessonId)!;
  const steps = lesson.steps;
  const [idx, setIdx] = useState(0);
  const [states, setStates] = useState<StepState[]>(() => steps.map((s, i) => initState(s, `${lessonId}-${i}`)));
  const [finished, setFinished] = useState(false);
  const [maxSeen, setMaxSeen] = useState(0);
  const t0 = useRef(Date.now());
  const step = steps[idx];
  const st = states[idx];

  useEffect(() => {
    setState((s) => ({ ...s, last: { lesson: lessonId, course: course.id } }));
  }, [lessonId, course.id]);

  useEffect(() => { window.scrollTo({ top: 0 }); setMaxSeen((m) => Math.max(m, idx)); }, [idx]);

  const patch = useCallback((i: number, p: Partial<StepState>) => setStates((ss) => ss.map((s, k) => (k === i ? { ...s, ...p } : s))), []);

  const check = () => {
    if (!isQuestion(step) || !canCheck(step, st.r)) return;
    const ok = grade(step as QuestionStep, st.r);
    patch(idx, { status: ok ? 'ok' : 'bad', first: st.first ?? ok, tries: st.tries + 1 });
  };

  const retry = () => {
    const fresh = initState(step, `${lessonId}-${idx}-${st.tries}`);
    patch(idx, { status: 'idle', r: step.kind === 'input' ? st.r : fresh.r });
  };

  const finish = () => {
    const qs = steps.map((s, i) => ({ s, st: states[i] })).filter(({ s }) => s.kind !== 'learn');
    const good = qs.filter(({ s, st: x }) => (s.kind === 'code' ? x.first : x.first)).length;
    const score = qs.length ? good / qs.length : 1;
    const xp = 20 + good * 5 + (score === 1 && qs.length ? 10 : 0);
    const prev = getState().lessons[lessonId];
    setState((s) => ({
      ...s,
      lessons: { ...s.lessons, [lessonId]: { done: true, best: Math.max(prev?.best ?? 0, score), at: Date.now(), runs: (prev?.runs ?? 0) + 1 } },
    }));
    addXp(prev?.done ? Math.round(xp / 2) : xp);
    enrollLesson(lessonId, steps);
    setFinished(true);
  };

  const next = () => {
    if (idx < steps.length - 1) setIdx(idx + 1);
    else finish();
  };

  // Enter = controleer / verder
  const primary = useRef<() => void>(() => {});
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return;
      const t = e.target as HTMLElement;
      if (t.closest('.cm-editor') || t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON') return;
      e.preventDefault();
      primary.current();
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);

  if (finished) return <Done lessonId={lessonId} states={states} steps={steps} secs={Math.round((Date.now() - t0.current) / 1000)} />;

  let foot: React.ReactNode;
  let footCls = 'player-foot';
  const feedback = (ok: boolean, explain?: string, extra?: React.ReactNode) => (
    <div className={'feedback ' + (ok ? 'ok' : 'bad')} aria-live="polite">
      <div className="h">{ok ? <IconCheckCircle /> : <IconAlert />}{ok ? pickPraise(idx) : 'Nog niet helemaal'}</div>
      {extra}
      {explain && <div className="x"><Md src={explain} /></div>}
    </div>
  );

  if (step.kind === 'learn') {
    primary.current = next;
    foot = <div className="in">{idx > 0 && <button className="btn ghost" style={{ flex: 'none', width: 50, padding: 0 }} onClick={() => setIdx(idx - 1)} aria-label="Vorige stap"><IconBack /></button>}<button className="btn" onClick={next}>{idx === steps.length - 1 ? 'Afronden' : 'Verder'}</button></div>;
  } else if (step.kind === 'code') {
    const solved = !!st.solved;
    primary.current = solved ? next : () => {};
    if (solved) {
      footCls += ' ok';
      foot = <>{feedback(true, step.explain)}<div className="in"><button className="btn ok" onClick={next}>Verder</button></div></>;
    } else {
      foot = <div className="in">
        {idx > 0 && <button className="btn ghost" style={{ flex: 'none', width: 50, padding: 0 }} onClick={() => setIdx(idx - 1)} aria-label="Vorige stap"><IconBack /></button>}
        {st.tries > 0 ? <button className="btn ghost" onClick={() => { patch(idx, { first: st.first ?? false }); next(); }}>Overslaan</button> : <span className="muted small" style={{ flex: 1 }}>Voer je code uit — als alle tests slagen, ga je verder.</span>}
      </div>;
    }
  } else {
    const q = step as QuestionStep;
    if (st.status === 'idle') {
      primary.current = check;
      foot = <div className="in">{idx > 0 && <button className="btn ghost" style={{ flex: 'none', width: 50, padding: 0 }} onClick={() => setIdx(idx - 1)} aria-label="Vorige stap"><IconBack /></button>}<button className="btn red" onClick={check} disabled={!canCheck(q, st.r)}>Controleer</button></div>;
    } else if (st.status === 'ok') {
      primary.current = next;
      footCls += ' ok';
      foot = <>{feedback(true, q.explain)}<div className="in"><button className="btn ok" onClick={next}>Verder</button></div></>;
    } else {
      primary.current = retry;
      footCls += ' bad';
      const reveal = st.tries >= 2 && q.kind === 'input' ? <div className="x">Een juist antwoord: <b><Md src={answerText(q)} inline /></b></div> : null;
      foot = <>{feedback(false, st.tries >= 2 || q.kind !== 'input' ? q.explain : q.hint ?? 'Kijk nog eens goed en probeer het opnieuw.', reveal)}<div className="in"><button className="btn ghost" onClick={next}>Verder</button><button className="btn warn" onClick={retry}>Opnieuw</button></div></>;
    }
  }

  return (
    <div className="player">
      <div className="player-top">
        <a className="iconbtn" href={`#cursus-${course.id}`} aria-label="Les sluiten"><IconClose /></a>
        <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={idx + 1}>
          {steps.map((_, i) => <i key={i} className={i < idx ? 'on' : i === idx ? 'cur' : ''} onClick={() => i <= maxSeen && setIdx(i)} style={{ cursor: i <= maxSeen ? 'pointer' : undefined }} />)}
        </div>
        <span className="tiny muted" style={{ minWidth: 40, textAlign: 'right', fontWeight: 600 }}>{idx + 1}/{steps.length}</span>
      </div>
      <div className="player-body">
        {idx === 0 && <div className="muted small" style={{ fontWeight: 600, marginTop: 6 }}>{course.title}</div>}
        <h2 className="step-title"><Md src={step.title ?? (idx === 0 ? lesson.title : defaultTitle(step))} inline /></h2>
        {step.body && <Md src={step.body} />}
        {step.widget && <Widget key={`${lesson.id}-${idx}`} spec={step.widget} />}
        {step.kind === 'choice' && <ChoiceView step={step} value={st.r as number[]} onChange={(v) => patch(idx, { r: v })} checked={st.status !== 'idle'} />}
        {step.kind === 'input' && <InputView step={step} value={st.r as string} onChange={(v) => patch(idx, { r: v })} checked={st.status !== 'idle'} correct={st.status === 'ok'} onSubmit={check} />}
        {step.kind === 'order' && <OrderView step={step} value={st.r as number[]} onChange={(v) => patch(idx, { r: v })} checked={st.status !== 'idle'} />}
        {step.kind === 'code' && <CodeStepView key={idx} step={step} st={st} onPatch={(p) => patch(idx, p)} />}
      </div>
      <div className={footCls}>{foot}</div>
    </div>
  );
}

function CodeStepView({ step, st, onPatch }: { step: CodeStep; st: StepState; onPatch: (p: Partial<StepState>) => void }) {
  return (
    <div style={{ marginTop: 8 }}>
      <CodePanel
        lang={step.lang}
        code={st.code ?? step.starter}
        onCode={(c) => onPatch({ code: c })}
        tests={step.tests}
        starter={step.starter}
        solution={step.solution}
        locked={!!st.solved}
        runLabel="Uitvoeren en testen"
        onResult={(r) => onPatch({ solved: r.ok, tries: st.tries + 1, first: st.first ?? r.ok })}
      />
      {step.hint && !st.solved && st.tries > 0 && <div className="hint"><Md src={step.hint} inline /></div>}
    </div>
  );
}

function answerText(q: QuestionStep): string {
  if (q.kind !== 'input') return '';
  const a = Array.isArray(q.answer) ? q.answer[0] : q.answer;
  return q.mode === 'text' ? String(a) : `\`${String(a)}\``;
}

const PRAISE = ['Juist!', 'Precies.', 'Helemaal goed.', 'Klopt.', 'Uitstekend.', 'Scherp gezien.'];
const pickPraise = (i: number) => PRAISE[i % PRAISE.length];
function defaultTitle(s: Step) {
  return s.kind === 'code' ? 'Programmeer' : s.kind === 'learn' ? '' : 'Jouw beurt';
}

function Done({ lessonId, states, steps, secs }: { lessonId: string; states: StepState[]; steps: Step[]; secs: number }) {
  const { course, lesson } = lessonById(lessonId)!;
  const nl = nextLesson(lessonId);
  const s = useStore((x) => x);
  const qs = steps.map((st, i) => ({ st, x: states[i] })).filter(({ st }) => st.kind !== 'learn');
  const good = qs.filter(({ x }) => x.first).length;
  const pct = qs.length ? Math.round((good / qs.length) * 100) : 100;
  const mm = Math.floor(secs / 60), ss = secs % 60;
  const seal = useMemo(() => (
    <svg className="seal" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="var(--paper-2)" />
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={60 + 40 * Math.cos(a)} y1={60 + 40 * Math.sin(a)} x2={60 + 50 * Math.cos(a)} y2={60 + 50 * Math.sin(a)} stroke={i % 2 ? 'var(--ink-3)' : 'var(--red)'} strokeWidth="2.5" strokeLinecap="round" />; })}
      <circle cx="60" cy="60" r="32" fill="var(--ink)" />
      <path d="m46 61 10 10 19-22" fill="none" stroke="var(--paper)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ), []);
  return (
    <div className="done-screen">
      <div className="in">
        {seal}
        <h1>Les voltooid</h1>
        <p className="muted" style={{ fontSize: 17 }}>{lesson.title} · {course.title}</p>
        <div className="big">
          <div><b>{pct}%</b><span>in één keer goed</span></div>
          <div><b>{mm}:{String(ss).padStart(2, '0')}</b><span>tijd</span></div>
          <div><b>{streak(s)}</b><span>dagen op rij</span></div>
        </div>
        {qs.length > 0 && <p className="muted small" style={{ marginTop: -8, marginBottom: 22 }}>De vragen uit deze les komen terug in Herhalen, met steeds grotere tussenpozen.</p>}
        <div className="actions">
          {nl ? <a className="btn red wide" href={`#les-${nl.id}`}>Volgende: {nl.title} <IconArrow /></a> : <a className="btn red wide" href={`#cursus-${course.id}`}>Cursus afgerond — terug naar overzicht</a>}
          <a className="btn ghost wide" href={`#cursus-${course.id}`}>Terug naar de cursus</a>
        </div>
      </div>
    </div>
  );
}
