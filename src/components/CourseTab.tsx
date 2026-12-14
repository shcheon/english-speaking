import { useEffect, useMemo, useState } from 'react';
import {
  grammarForTrack,
  situationsForTrack,
  type CourseExam,
  type CoursePhrase,
  type CourseTrack,
} from '../data/course';
import type { ExamFeedback } from '../lib/types';

export type CourseMode = 'situation' | 'grammar' | null;
export type CourseStep = 1 | 2 | 3 | 4;

interface CourseTabProps {
  /** 일상·여행 / OPIc 시험 */
  track: CourseTrack;
  onSetTrack: (track: CourseTrack) => void;
  mode: CourseMode;
  /** 고른 상황·문법의 id (없으면 '') */
  id: string;
  step: CourseStep;
  answer: string;
  submitted: boolean;
  feedback: ExamFeedback | null;
  onSetMode: (mode: 'situation' | 'grammar') => void;
  onSelect: (id: string) => void;
  onStep: (step: CourseStep) => void;
  onSpeak: (text: string, rate: number) => void;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
}

const STEP_LABELS = ['모드', '개념', '연습', '실전'];

function shuffle<T>(items: T[]): T[] {
  const list = items.slice();
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}

/** 학습 모드 — ① 상황/문법 고르기 ② 대화·개념 ③ 연습 ④ 응용 실전 */
export default function CourseTab({
  track,
  onSetTrack,
  mode,
  id,
  step,
  answer,
  submitted,
  feedback,
  onSetMode,
  onSelect,
  onStep,
  onSpeak,
  onAnswerChange,
  onSubmit,
  onRetry,
}: CourseTabProps) {
  const situations = situationsForTrack(track);
  const grammars = grammarForTrack(track);
  const situation = mode === 'situation' ? situations.find((s) => s.id === id) ?? null : null;
  const grammar = mode === 'grammar' ? grammars.find((g) => g.id === id) ?? null : null;

  const lesson = situation || grammar;
  const exam: CourseExam | null = lesson ? lesson.exam : null;
  const phrases: CoursePhrase[] = lesson ? lesson.phrases : [];
  const practice = lesson ? lesson.practice : null;

  /* 3단계 단어 블록 — 코스가 바뀌면 다시 섞는다 */
  const [shuffleKey, setShuffleKey] = useState(0);
  const words = useMemo(
    () => (practice ? shuffle(practice.en.split(/\s+/).map((w, i) => ({ w, i }))) : []),
    [practice, shuffleKey],
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    setPicked([]);
    setSolved(false);
  }, [practice?.en]);

  const built = picked.map((i) => words[i]?.w ?? '').join(' ');
  const done = solved || (practice ? built === practice.en : false);

  const pick = (idx: number) => {
    if (done) return;
    const next = [...picked, idx];
    setPicked(next);
    if (practice && next.map((i) => words[i].w).join(' ') === practice.en) setSolved(true);
  };

  const unpick = (pos: number) => {
    if (solved) return;
    setPicked((prev) => prev.filter((_, i) => i !== pos));
  };

  const resetPuzzle = () => {
    setPicked([]);
    setSolved(false);
    setShuffleKey((k) => k + 1);
  };

  const canNext = step === 1 ? Boolean(mode && lesson) : true;
  const goNext = () => {
    if (!canNext) return;
    onStep((Math.min(4, step + 1) as CourseStep));
  };

  return (
    <section id="tab-course">
      {/* ---------- 스텝퍼 ---------- */}
      <ol className="stepper" aria-label="학습 단계">
        {STEP_LABELS.map((label, i) => {
          const n = (i + 1) as CourseStep;
          const state = n === step ? ' is-now' : n < step ? ' is-done' : '';
          return (
            <li key={label} className={'step-unit' + state}>
              <button
                type="button"
                className="step-btn"
                aria-current={n === step ? 'step' : undefined}
                disabled={n > step && !(n === 1)}
                onClick={() => onStep(n)}
              >
                <span className="step-num">{n < step ? '✓' : n}</span>
                <span className="step-lb">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ---------- 1단계: 모드 선택 ---------- */}
      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">무엇으로 연습할까요?</h2>
          <p className="course-sub">먼저 트랙을 고르고, 상황 대화나 문법 중 하나로 시작하세요.</p>

          <div className="track-cards">
            <button
              type="button"
              className={'track-card' + (track === 'daily' ? ' is-on' : '')}
              onClick={() => onSetTrack('daily')}
            >
              <b>일상·여행</b>
              <i>관광 · 식당 · 쇼핑 · 취미 · 선호도</i>
            </button>
            <button
              type="button"
              className={'track-card' + (track === 'opic' ? ' is-on' : '')}
              onClick={() => onSetTrack('opic')}
            >
              <b>OPIc 시험</b>
              <i>자기소개 · 주거 · 여가 · 경험 · 롤플레이</i>
            </button>
          </div>

          <div className="mode-cards">
            <button
              type="button"
              className={'mode-card' + (mode === 'situation' ? ' is-on' : '')}
              onClick={() => onSetMode('situation')}
            >
              <span className="mode-ico" aria-hidden="true">🗣️</span>
              <b>상황 모드</b>
              <i>
                {track === 'opic'
                  ? '자기소개·주거·여가·경험·롤플레이 답변으로 익히기'
                  : '관광·식당·쇼핑·취미·선호도 대화로 익히기'}
              </i>
            </button>
            <button
              type="button"
              className={'mode-card' + (mode === 'grammar' ? ' is-on' : '')}
              onClick={() => onSetMode('grammar')}
            >
              <span className="mode-ico" aria-hidden="true">📐</span>
              <b>문법 모드</b>
              <i>
                {track === 'opic'
                  ? '공통 문법 + 묘사 현재진행·비교/변화'
                  : '현재·과거·미래·완료·가정법 틀 잡기'}
              </i>
            </button>
          </div>

          {mode === 'situation' && (
            <div className="course-list">
              {situations.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={'course-pick' + (id === s.id ? ' is-on' : '')}
                  onClick={() => onSelect(s.id)}
                >
                  <span aria-hidden="true">{s.icon}</span> {s.label}
                </button>
              ))}
            </div>
          )}

          {mode === 'grammar' && (
            <div className="course-list">
              {grammars.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={'course-pick' + (id === g.id ? ' is-on' : '')}
                  onClick={() => onSelect(g.id)}
                >
                  <span aria-hidden="true">📐</span> {g.label}
                </button>
              ))}
            </div>
          )}

          {!lesson && mode ? (
            <p className="course-hint">위에서 하나를 골라 주세요.</p>
          ) : null}
        </div>
      )}

      {/* ---------- 2단계: 대화 / 개념 ---------- */}
      {step === 2 && lesson && (
        <div className="card course-card">
          {situation ? (
            <>
              <div className="course-head">
                <span className="type-badge">상황 · {situation.label}</span>
                <span className="course-scene">{situation.scene}</span>
              </div>
              <div className="dialog">
                {situation.dialog.map((line, i) => (
                  <div key={i} className={'bubble-row ' + (line.who === 'A' ? 'is-a' : 'is-b')}>
                    <span className="bubble-who" aria-hidden="true">{line.who}</span>
                    <div className="bubble">
                      <p className="bubble-en">{line.en}</p>
                      <p className="bubble-ko">{line.ko}</p>
                      <button
                        className="bubble-play"
                        type="button"
                        aria-label="이 문장 듣기"
                        onClick={() => onSpeak(line.en, 1)}
                      >
                        🔊
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : grammar ? (
            <>
              <div className="course-head">
                <span className="type-badge">문법 · {grammar.label}</span>
              </div>
              <p className="grammar-point">{grammar.point}</p>
              <p className="grammar-form">{grammar.form}</p>
              <div className="grammar-ex">
                {grammar.examples.map((ex, i) => (
                  <div className="grammar-row" key={i}>
                    <div>
                      <p className="grammar-en">{ex.en}</p>
                      <p className="grammar-ko">{ex.ko}</p>
                    </div>
                    <button className="bubble-play" type="button" aria-label="예문 듣기" onClick={() => onSpeak(ex.en, 1)}>
                      🔊
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* ---------- 3단계: 연습 ---------- */}
      {step === 3 && practice && (
        <div className="card course-card">
          <div className="course-head">
            <span className="type-badge">연습 · 단어 블록</span>
            <span className="course-scene">방금 본 문장을 순서대로 맞춰 보세요.</span>
          </div>

          <p className="practice-ko">{practice.ko}</p>

          <div className="puzzle-slots">
            {picked.length ? (
              picked.map((wi, pos) => (
                <button key={pos} className="word-chip picked" onClick={() => unpick(pos)}>
                  {words[wi]?.w}
                </button>
              ))
            ) : (
              <span style={{ fontSize: 12.5, color: 'var(--ink-muted)', alignSelf: 'center' }}>
                여기에 단어가 차례로 채워져요
              </span>
            )}
          </div>

          <div className="puzzle-pool">
            {words.map((o, idx) => (
              <button
                key={o.i}
                className={'word-chip' + (picked.indexOf(idx) >= 0 ? ' hidden' : '')}
                onClick={() => pick(idx)}
              >
                {o.w}
              </button>
            ))}
          </div>

          {done ? (
            <p className="practice-ok">🎉 정답! {practice.en}</p>
          ) : (
            <p className="course-hint">단어를 차례로 눌러 문장을 완성해 보세요.</p>
          )}

          <div className="course-actions">
            <button className="btn" type="button" onClick={resetPuzzle}>
              ↺ 다시 섞기
            </button>
            <button className="btn soft" type="button" onClick={() => onSpeak(practice.en, 1)}>
              🔊 문장 듣기
            </button>
          </div>

          <div className="phrase-box">
            <h4>핵심 표현</h4>
            <ul>
              {phrases.map((p) => (
                <li key={p.en}>
                  <b>{p.en}</b>
                  <span>{p.ko}</span>
                  <button className="bubble-play" type="button" aria-label="표현 듣기" onClick={() => onSpeak(p.en, 1)}>
                    🔊
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ---------- 4단계: 응용 실전 ---------- */}
      {step === 4 && exam && (
        <div className="card course-card">
          <div className="course-head">
            <span className="type-badge">실전 · 응용 문제</span>
            <span className="course-scene">배운 표현으로 내 이야기를 말해 보세요.</span>
          </div>

          <p className="exam-q">{exam.qEn}</p>
          <p className="course-ko">{exam.qKo}</p>

          <div className="exam-listen">
            <button className="btn purple" style={{ flex: 1 }} type="button" onClick={() => onSpeak(exam.qEn, 1)}>
              🔊 질문 듣기
            </button>
            <button className="btn" style={{ padding: '8px 12px' }} type="button" onClick={() => onSpeak(exam.qEn, 0.8)}>
              🐢 0.8x
            </button>
          </div>

          <textarea
            className="answer-box exam-answer"
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="배운 표현을 넣어 영어로 답해 보세요. 제출하면 세 가지로 나눠 채점해 드려요."
            aria-label="응용 실전 답변"
          />

          <button className="btn primary full" type="button" onClick={onSubmit} disabled={submitted}>
            {submitted ? '제출 완료 ✓' : '답변 제출'}
          </button>

          {submitted && feedback ? (
            <div className="exam-result">
              <div className="exam-model">
                <div className="exam-model-head">
                  <strong>모범 답안</strong>
                  <button className="btn soft" style={{ padding: '5px 9px', fontSize: 11.5 }} type="button" onClick={() => onSpeak(exam.modelEn, 1)}>
                    🔊
                  </button>
                </div>
                <p className="exam-model-en">{exam.modelEn}</p>
                <p className="exam-model-ko">{exam.modelKo}</p>
              </div>

              <section className="fb-group good" aria-label="잘한 점">
                <h4><span className="fb-num">①</span> 잘한 점</h4>
                <ul>{feedback.good.map((l) => <li key={l}>{l}</li>)}</ul>
              </section>
              <section className="fb-group weak" aria-label="아쉬운 점">
                <h4><span className="fb-num">②</span> 아쉬운 점</h4>
                <ul>{(feedback.weak.length ? feedback.weak : ['눈에 띄는 아쉬운 점은 없어요.']).map((l) => <li key={l}>{l}</li>)}</ul>
              </section>
              <section className="fb-group fix" aria-label="보완점">
                <h4><span className="fb-num">③</span> 보완점</h4>
                <ul>{feedback.fix.map((l) => <li key={l}>{l}</li>)}</ul>
              </section>

              <div className="exam-result-meta">
                {feedback.wordCount}단어 · 오류 {feedback.errorCount} · 주의 {feedback.warnCount}
              </div>

              <div className="exam-actions">
                <button className="btn" type="button" onClick={onRetry}>다시 쓰기</button>
                <button className="btn primary" type="button" onClick={() => onStep(1)}>다른 코스 고르기</button>
              </div>
            </div>
          ) : (
            <p className="exam-hint">제출하면 ① 잘한 점 ② 아쉬운 점 ③ 보완점과 모범 답안을 함께 보여 드려요.</p>
          )}
        </div>
      )}

      {step < 4 ? (
        <div className="course-next">
          <button className="btn primary full" type="button" onClick={goNext} disabled={!canNext}>
            {step === 1 ? '다음 단계 · 개념 보기 →' : step === 2 ? '다음 단계 · 연습하기 →' : '다음 단계 · 실전 문제 →'}
          </button>
        </div>
      ) : null}

      {step > 1 ? (
        <div className="course-back">
          <button className="counter-btn" type="button" onClick={() => onStep((step - 1) as CourseStep)}>
            ‹ {STEP_LABELS[step - 2]} 단계로
          </button>
        </div>
      ) : null}
    </section>
  );
}
