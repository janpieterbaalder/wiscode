import { useEffect, useMemo, useState } from 'react';
import { useStore, getState, addXp, addDays, dayKey } from '../lib/store';
import { dueCards, gradeCard, isQuestion, cardId, cardCourses, INTERVALS, type Card } from '../lib/srs';
import { allLessons, courseById, fullLesson, lessonById, useCourses } from '../content';
import { canCheck, grade, shuffledOrder, type Response } from '../lib/grade';
import { useEnter } from '../lib/useEnter';
import { ChoiceView, InputView, OrderView } from '../steps/QuestionViews';
import { Md } from '../components/Md';
import { Widget } from '../widgets';
import { IconCheckCircle, IconAlert, IconClose } from '../components/Icons';
import { TopBar } from './Home';

function initial(card: Card): Response {
  const s = card.step;
  if (s.kind === 'order') return shuffledOrder(s.items.length, card.id + Date.now());
  if (s.kind === 'choice') return [];
  return '';
}

export function Review({ onStart }: { onStart: (cards: Card[]) => void }) {
  const s = useStore((x) => x);
  const today = dayKey();
  const { ready, error } = useCourses(cardCourses(s));
  const due = useMemo(() => (ready ? dueCards(s, 1000) : []), [s, ready]);
  const total = Object.keys(s.cards).length;
  const upcoming = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today, i + 1));
    return days.map((d) => ({ d, n: Object.values(s.cards).filter((c) => c.due === d).length }));
  }, [s.cards, today]);
  const boxes = useMemo(() => {
    const b = Array(INTERVALS.length).fill(0);
    Object.values(s.cards).forEach((c) => b[c.box]++);
    return b;
  }, [s.cards]);

  const extra = () => {
    const pool: Card[] = [];
    for (const { lesson, course } of allLessons) {
      if (!s.lessons[lesson.id]?.done) continue;
      (fullLesson(lesson.id)?.steps ?? []).forEach((st, i) => { if (isQuestion(st)) pool.push({ id: cardId(lesson.id, i), lessonId: lesson.id, courseId: course.id, step: st }); });
    }
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    if (pool.length) onStart(pool.slice(0, 10));
  };
  const maxUp = Math.max(1, ...upcoming.map((u) => u.n));
  const weekday = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('nl-NL', { weekday: 'short' });

  return (
    <>
      <TopBar />
      <div className="wrap">
        <div className="page-head">
          <h1>Herhalen</h1>
          <p>Wat je één keer leert, vergeet je. Wat je op het juiste moment herhaalt, blijft. Elke vraag die je goed hebt, komt pas na een langere pauze terug: 1, 3, 7, 16, 35 en 80 dagen.</p>
        </div>
        <div className="two">
          <div className="panel" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span className="display" style={{ fontSize: 64, color: due.length ? 'var(--red)' : 'var(--ink)' }}>{ready ? due.length : '…'}</span>
              <span className="muted">{due.length === 1 ? 'vraag staat klaar' : 'vragen staan klaar'}</span>
            </div>
            {error ? (
              <p className="muted" style={{ margin: 0 }}>De vragen konden niet laden. Controleer je verbinding en herlaad de pagina.</p>
            ) : !ready ? (
              <p className="muted" style={{ margin: 0 }}>Vragen laden…</p>
            ) : due.length > 0 ? (
              <button className="btn red" onClick={() => onStart(due.slice(0, 12))}>Herhaal {due.length === 1 ? '1 vraag' : `${Math.min(12, due.length)} vragen`}</button>
            ) : total > 0 ? (
              <p className="muted" style={{ margin: 0 }}>Alles is bij. Kom morgen terug, of oefen extra.</p>
            ) : (
              <p className="muted" style={{ margin: 0 }}>Nog niets te herhalen. Rond een les af; de vragen eruit verschijnen hier vanaf morgen.</p>
            )}
            {total > 0 && <button className="btn ghost" onClick={extra} disabled={!ready}>Extra oefenen (10 willekeurige vragen)</button>}
          </div>
          <div className="panel">
            <h3 style={{ marginBottom: 12 }}>Komende 7 dagen</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 8, alignItems: 'end', height: 120 }}>
              {upcoming.map((u) => (
                <div key={u.d} style={{ display: 'grid', gap: 6, justifyItems: 'center', alignContent: 'end', height: '100%' }}>
                  <span className="tiny" style={{ fontWeight: 700 }}>{u.n || ''}</span>
                  <div style={{ width: '100%', height: `${(u.n / maxUp) * 70}px`, minHeight: 3, background: u.n ? 'var(--ink)' : 'var(--paper-3)', borderRadius: 4 }} />
                  <span className="tiny muted">{weekday(u.d)}</span>
                </div>
              ))}
            </div>
            <h3 style={{ margin: '22px 0 12px' }}>Kaarten per doos</h3>
            <div className="bars">
              {boxes.slice(1).map((n, i) => (
                <div className="row" key={i}>
                  <span>Doos {i + 1} <span className="muted tiny">({INTERVALS[i + 1]} d)</span></span>
                  <div className="track"><i style={{ width: `${(n / Math.max(1, total)) * 100}%`, background: i >= 4 ? 'var(--red)' : undefined }} /></div>
                  <b>{n}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function Session({ cards, onEnd }: { cards: Card[]; onEnd: () => void }) {
  const [i, setI] = useState(0);
  const [r, setR] = useState<Response>(() => initial(cards[0]));
  const [status, setStatus] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [score, setScore] = useState(0);
  const card = cards[i];
  const primary = useEnter();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [i]);
  if (!card) {
    primary.current = onEnd;
    return (
      <div className="done-screen"><div className="in">
        <h1>Sessie klaar</h1>
        <p className="muted" style={{ fontSize: 17 }}>{score} van {cards.length} goed. Goed beantwoorde vragen schuiven een doos op.</p>
        <div className="actions" style={{ marginTop: 24 }}><button className="btn red wide" onClick={onEnd}>Terug</button></div>
      </div></div>
    );
  }
  const step = card.step;
  const check = () => {
    if (!canCheck(step, r)) return;
    const ok = grade(step, r);
    setStatus(ok ? 'ok' : 'bad');
    if (ok) setScore((v) => v + 1);
    if (getState().cards[card.id]) gradeCard(card.id, ok);
    if (ok) addXp(3);
  };
  const next = () => {
    const n = i + 1;
    setI(n);
    setStatus('idle');
    if (cards[n]) setR(initial(cards[n]));
  };
  primary.current = status === 'idle' ? check : next;
  const c = courseById(card.courseId);
  return (
    <div className="player">
      <div className="player-top">
        <button className="iconbtn" onClick={onEnd} aria-label="Stoppen"><IconClose /></button>
        <div className="progress">{cards.map((_, k) => <i key={k} className={k < i ? 'on' : k === i ? 'cur' : ''} />)}</div>
        <span className="tiny muted" style={{ minWidth: 40, textAlign: 'right', fontWeight: 600 }}>{i + 1}/{cards.length}</span>
      </div>
      <div className="player-body">
        <div className="muted small" style={{ fontWeight: 600, marginTop: 6 }}>{c?.title} · {lessonById(card.lessonId)?.lesson.title}</div>
        {step.title && <h2 className="step-title"><Md src={step.title} inline /></h2>}
        {step.body && <Md src={step.body} />}
        {step.widget && <Widget key={card.id} spec={step.widget} />}
        {step.kind === 'choice' && <ChoiceView step={step} value={r as number[]} onChange={setR} checked={status !== 'idle'} />}
        {step.kind === 'input' && <InputView key={card.id} step={step} value={r as string} onChange={setR} checked={status !== 'idle'} correct={status === 'ok'} onSubmit={check} />}
        {step.kind === 'order' && <OrderView step={step} value={r as number[]} onChange={setR} checked={status !== 'idle'} />}
      </div>
      <div className={'player-foot' + (status === 'ok' ? ' ok' : status === 'bad' ? ' bad' : '')}>
        {status !== 'idle' && (
          <div className={'feedback ' + (status === 'ok' ? 'ok' : 'bad')}>
            <div className="h">{status === 'ok' ? <IconCheckCircle /> : <IconAlert />}{status === 'ok' ? 'Juist!' : 'Niet goed — deze komt morgen terug'}</div>
            {step.explain && <div className="x"><Md src={step.explain} /></div>}
          </div>
        )}
        <div className="in">
          {status === 'idle' ? <button className="btn red" onClick={check} disabled={!canCheck(step, r)}>Controleer</button>
            : <button className={'btn ' + (status === 'ok' ? 'ok' : 'warn')} onClick={next}>Verder</button>}
        </div>
      </div>
    </div>
  );
}
