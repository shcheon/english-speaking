import { useEffect, useMemo, useState } from 'react';
import {
  categoriesForMode,
  findLesson,
  lessonsForMode,
  OPIC_SITUATIONS_NEW,
  TUTORIAL_MODES,
  type TutorialModeId,
} from '../data/tutorial';
import { prepareTutorialQuiz } from '../lib/quiz';
import { dayLabel } from '../lib/storage';
import type { TutorialRecord } from '../lib/types';
import SceneArt from './SceneArt';

const STEP_LABELS = ['모드', '카테고리', '개념', '연습', '실전'];

interface TutorialTabProps {
  mode: TutorialModeId | null;
  /** 관광여행 카테고리 id · OPIC 질문 유형 id · 느낌·경험 레슨 id */
  catId: string;
  /** OPIC 상황 id */
  sitId: string;
  /** 1 모드 · 2 카테고리 · 3 개념 · 4 연습 · 5 실전 */
  step: number;
  answer: string;
  submitted: boolean;
  records: TutorialRecord[];
  onMode: (mode: TutorialModeId) => void;
  onCat: (catId: string) => void;
  onSit: (sitId: string) => void;
  onStep: (step: number) => void;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onSpeak: (text: string, rate: number) => void;
  onRemoveRecord: (id: string) => void;
}

/**
 * 튜토리얼 학습 — 모드 > 카테고리 > 개념 > 연습 > 실전 5단계.
 * 개념은 한 대사씩 넘기며 보고(Prev/Next), 끝까지 보면 중요 표현·문법 설명이 열린다.
 */
export default function TutorialTab({
  mode,
  catId,
  sitId,
  step,
  answer,
  submitted,
  records,
  onMode,
  onCat,
  onSit,
  onStep,
  onAnswerChange,
  onSubmit,
  onSpeak,
  onRemoveRecord,
}: TutorialTabProps) {
  const lesson = findLesson(mode, catId, sitId);
  const categories = categoriesForMode(mode);
  const feelLessons = mode === 'feel' ? lessonsForMode('feel') : [];
  const skipCategory = mode === 'feel';

  /* ---------- 개념: 한 대사씩 ---------- */
  const [lineIdx, setLineIdx] = useState(0);
  const [showKo, setShowKo] = useState(false);
  /* ---------- 연습: 문항별 고른 보기 ---------- */
  const [picks, setPicks] = useState<Record<number, number>>({});

  const lessonId = lesson ? lesson.id : '';
  useEffect(() => {
    setLineIdx(0);
    setShowKo(false);
    setPicks({});
  }, [lessonId]);

  const quiz = useMemo(() => (lesson ? prepareTutorialQuiz(lesson.quiz) : []), [lesson]);
  const rightCount = quiz.filter((item, i) => picks[i] === item.answer).length;
  const answeredCount = Object.keys(picks).length;
  const dialogDone = Boolean(lesson) && lineIdx >= (lesson ? lesson.dialog.length - 1 : 0);

  const goNextStep = () => {
    const next = skipCategory && step === 1 ? 3 : Math.min(5, step + 1);
    onStep(next);
  };

  const canNext = step === 1 ? Boolean(mode) : step === 2 ? Boolean(lesson) : true;

  return (
    <section id="tab-course">
      {/* ---------- 스텝퍼 ---------- */}
      <ol className="stepper" aria-label="학습 단계">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const skipped = skipCategory && n === 2;
          const state = skipped ? ' is-skip' : n === step ? ' is-now' : n < step ? ' is-done' : '';
          return (
            <li key={label} className={'step-unit' + state}>
              <button
                type="button"
                className="step-btn"
                aria-current={n === step ? 'step' : undefined}
                disabled={skipped || n > step}
                onClick={() => onStep(n)}
              >
                <span className="step-num">{skipped ? '–' : n < step ? '✓' : n}</span>
                <span className="step-lb">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* ---------- 1단계: 모드 ---------- */}
      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">어떤 상황으로 연습할까요?</h2>
          <p className="course-sub">모드를 고르면 그 모드에 맞는 카테고리와 대화가 이어져요.</p>
          <div className="mode-cards">
            {TUTORIAL_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={'mode-card' + (mode === m.id ? ' is-on' : '')}
                onClick={() => onMode(m.id)}
              >
                <span className="mode-ico" aria-hidden="true">
                  {m.icon}
                </span>
                <b>{m.label}</b>
                <i>{m.sub}</i>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ---------- 2단계: 카테고리 ---------- */}
      {step === 2 && mode === 'tour' && (
        <div className="card course-card">
          <h2 className="course-h">여행에서 만나는 상황</h2>
          <p className="course-sub">10가지 상황 중 하나를 고르면 그 장면의 대화가 시작돼요.</p>
          <div className="cat-grid">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={'cat-card' + (catId === c.id ? ' is-on' : '')}
                onClick={() => {
                  onCat(c.id);
                  onStep(3);
                }}
              >
                <span className="cat-ico" aria-hidden="true">
                  {c.icon}
                </span>
                <b>{c.label}</b>
                <i>{c.sub}</i>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && mode === 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">질문 유형 × 상황</h2>
          <p className="course-sub">OPIc IH 빈출 유형과 상황을 조합해 답변 구조를 잡아요.</p>

          <h3 className="cat-group-h">질문 유형</h3>
          <div className="course-list">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={'course-pick' + (catId === c.id ? ' is-on' : '')}
                onClick={() => onCat(c.id)}
              >
                <span aria-hidden="true">{c.icon}</span> {c.label}
              </button>
            ))}
          </div>

          <h3 className="cat-group-h">상황</h3>
          <div className="course-list">
            {OPIC_SITUATIONS_NEW.map((s) => (
              <button
                key={s.id}
                type="button"
                className={'course-pick' + (sitId === s.id ? ' is-on' : '')}
                onClick={() => onSit(s.id)}
              >
                <span aria-hidden="true">{s.icon}</span> {s.label}
              </button>
            ))}
          </div>

          {lesson ? (
            <p className="course-hint">
              지금 조합 · {lesson.title} — 아래 ‘개념 보기’로 이어서 시작하세요.
            </p>
          ) : null}
        </div>
      )}

      {/* ---------- 3단계: 개념 ---------- */}
      {step === 3 && lesson && (
        <>
          <div className="card course-card scene-card">
            <div className="scene-head">
              <SceneArt id={lesson.art} />
              <div className="scene-overlay">
                <span className="type-badge scene-badge">{lesson.catLabel}</span>
                <p className="scene-title">{lesson.title}</p>
                <p className="scene-desc">{lesson.scene}</p>
                <div className="role-row">
                  <span className="role-chip is-a">{lesson.roles.a}</span>
                  <span className="role-chip is-b">{lesson.roles.b}</span>
                </div>
              </div>
            </div>

            {skipCategory && (
              <div className="course-list" style={{ marginTop: 10 }}>
                {feelLessons.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={'course-pick' + (lesson.id === l.id ? ' is-on' : '')}
                    onClick={() => onCat(l.id)}
                  >
                    <span aria-hidden="true">💭</span> {l.catLabel}
                  </button>
                ))}
              </div>
            )}

            <div className="dialog-head">
              <span className="dialog-progress" aria-live="polite">
                {lineIdx + 1} / {lesson.dialog.length}
              </span>
              <button className="btn soft dialog-ko-btn" type="button" onClick={() => setShowKo((v) => !v)}>
                {showKo ? '한국어 숨기기' : '한국어 보기'}
              </button>
            </div>

            <div className="dialog turn-dialog">
              {lesson.dialog.slice(0, lineIdx + 1).map((line, i) => {
                const isB = line.who === 'B';
                const name = isB ? lesson.roles.b : lesson.roles.a;
                const fresh = i === lineIdx;
                return (
                  <div key={i} className={'bubble-row' + (isB ? ' is-b' : ' is-a') + (fresh ? ' is-fresh' : '')}>
                    <span className="bubble-who" aria-hidden="true">
                      {name}
                    </span>
                    <div className="bubble">
                      <p className="bubble-en">{line.en}</p>
                      {showKo ? <p className="bubble-ko">{line.ko}</p> : null}
                      <button
                        className="bubble-play"
                        type="button"
                        aria-label="이 대사 듣기"
                        onClick={() => onSpeak(line.en, 1)}
                      >
                        🔊
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="turn-nav">
              <button
                className="btn"
                type="button"
                disabled={lineIdx === 0}
                onClick={() => setLineIdx((v) => Math.max(0, v - 1))}
              >
                ‹ Prev
              </button>
              <button
                className="btn primary"
                type="button"
                disabled={dialogDone}
                onClick={() => setLineIdx((v) => Math.min(lesson.dialog.length - 1, v + 1))}
              >
                Next ›
              </button>
            </div>
          </div>

          {dialogDone && (
            <div className="card course-card notes-card">
              <div className="course-head">
                <span className="type-badge gen">중요 표현·문법</span>
                <span className="course-scene">방금 대화에서 그대로 가져다 쓸 것들</span>
              </div>
              <ol className="note-list">
                {lesson.notes.map((note, i) => (
                  <li key={note.title}>
                    <span className="note-num">{i + 1}</span>
                    <div>
                      <p className="note-head">
                        <span className="note-tag">{note.tag}</span> {note.title}
                      </p>
                      <p className="note-body">{note.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}

      {/* ---------- 4단계: 연습 ---------- */}
      {step === 4 && lesson && (
        <div className="card course-card">
          <div className="course-head">
            <span className="type-badge">연습 · 객관식</span>
            <span className="course-scene">
              {answeredCount}/{quiz.length} 응답 · 정답 {rightCount}
            </span>
          </div>

          <ol className="turn-quiz-list">
            {quiz.map((item, qi) => {
              const picked = picks[qi];
              const answered = picked !== undefined;
              const correct = answered && picked === item.answer;
              return (
                <li key={item.q} className="turn-quiz">
                  <p className="turn-quiz-q">
                    <span className="note-num">{qi + 1}</span>
                    {item.q}
                  </p>
                  <div className="quiz-options">
                    {item.options.map((opt, oi) => {
                      let cls = 'quiz-opt';
                      if (answered && oi === item.answer) cls += ' is-answer';
                      else if (answered && oi === picked) cls += ' is-wrong';
                      return (
                        <button
                          key={opt + oi}
                          type="button"
                          className={cls}
                          disabled={answered}
                          onClick={() => setPicks((prev) => ({ ...prev, [qi]: oi }))}
                        >
                          <span className="quiz-opt-num" aria-hidden="true">
                            {oi + 1}
                          </span>
                          <span className="quiz-opt-txt">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered ? (
                    <p className={correct ? 'quiz-inline is-right' : 'quiz-inline is-wrong'} role="status">
                      <b>{correct ? '✓ 정답' : '✗ 오답 — 정답: ' + item.options[item.answer]}</b> · {item.why}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* ---------- 5단계: 실전 ---------- */}
      {step === 5 && lesson && (
        <>
          <div className="card course-card">
            <div className="course-head">
              <span className="type-badge">실전 · 응용 질문</span>
              <span className="course-scene">{lesson.title}</span>
            </div>

            <p className="exam-q">{lesson.real.qEn}</p>
            <p className="course-ko">{lesson.real.qKo}</p>

            <div className="exam-listen">
              <button className="btn purple" style={{ flex: 1 }} type="button" onClick={() => onSpeak(lesson.real.qEn, 1)}>
                🔊 질문 듣기
              </button>
              <button className="btn" style={{ padding: '8px 12px' }} type="button" onClick={() => onSpeak(lesson.real.qEn, 0.8)}>
                🐢 0.8x
              </button>
            </div>

            <textarea
              className="answer-box exam-answer"
              value={answer}
              onChange={(e) => onAnswerChange(e.target.value)}
              placeholder="배운 표현을 넣어 영어로 답해 보세요. 제출하면 기록에 남아 피클에게 검토를 맡길 수 있어요."
              aria-label="튜토리얼 실전 답변"
            />

            <button className="btn primary full" type="button" onClick={onSubmit} disabled={submitted}>
              {submitted ? '제출 완료 ✓' : '답변 제출하고 기록에 남기기'}
            </button>

            {submitted ? (
              <div className="exam-result">
                <div className="exam-result-meta">
                  ✓ 기록에 저장했어요 — 질문 · 내 답변 · 모드/카테고리 · 날짜를 함께 남겼어요.
                </div>
                <a
                  className="btn soft full"
                  style={{ marginTop: 8 }}
                  href="prompt:영어스피킹 튜토리얼에서 방금 제출한 실전 답변을 피클이 검토해 줘"
                >
                  ✨ 피클에게 AI 검토받기
                </a>
              </div>
            ) : (
              <p className="exam-hint">제출한 답변은 아래 ‘내 실전 답변 기록’에 쌓여요.</p>
            )}
          </div>

          <div className="card course-card">
            <div className="course-head">
              <span className="type-badge">내 실전 답변 기록</span>
              <span className="course-scene">{records.length}건 · 최신이 앞</span>
            </div>
            {records.length === 0 ? (
              <p className="course-hint">아직 저장한 답변이 없어요. 위에서 답을 적고 제출해 보세요.</p>
            ) : (
              <ul className="tut-log">
                {records.slice(0, 8).map((r) => (
                  <li key={r.id}>
                    <div className="tut-log-head">
                      <span className="type-badge">{r.modeLabel}</span>
                      <span className="tut-log-date">{dayLabel(new Date(r.at).toISOString())}</span>
                      <button className="btn tut-log-del" type="button" onClick={() => onRemoveRecord(r.id)}>
                        삭제
                      </button>
                    </div>
                    <p className="tut-log-q">{r.qEn}</p>
                    <p className="tut-log-a">{r.answer}</p>
                    <p className="tut-log-meta">{r.catLabel} · {r.lessonTitle}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {/* ---------- 단계 이동 ---------- */}
      {step < 5 ? (
        <div className="course-next">
          <button className="btn primary full" type="button" onClick={goNextStep} disabled={!canNext}>
            {step === 1
              ? skipCategory
                ? '다음 단계 · 개념 보기 →'
                : '다음 단계 · 카테고리 고르기 →'
              : step === 2
                ? '다음 단계 · 개념 보기 →'
                : step === 3
                  ? '다음 단계 · 연습하기 →'
                  : '다음 단계 · 실전 문제 →'}
          </button>
        </div>
      ) : null}

      {step > 1 ? (
        <div className="course-back">
          <button
            className="counter-btn"
            type="button"
            onClick={() => onStep(skipCategory && step === 3 ? 1 : step - 1)}
          >
            ‹ {skipCategory && step === 3 ? '모드' : STEP_LABELS[step - 2]} 단계로
          </button>
        </div>
      ) : null}
    </section>
  );
}
