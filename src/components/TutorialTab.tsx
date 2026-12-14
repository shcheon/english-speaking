import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  categoriesForMode,
  findLesson,
  lessonSets,
  lessonsForMode,
  meSide,
  OPIC_SITUATIONS_NEW,
  TUTORIAL_MODES,
  type TutorialModeId,
  type TutorialQuestion,
  type TutorialVariant,
} from '../data/tutorial';
import { prepareTutorialQuiz } from '../lib/quiz';
import { speechBudget, stopSpeak, type SpeakOptions } from '../lib/tts';
import SceneArt from './SceneArt';
import TranslateHelper from './TranslateHelper';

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
  onMode: (mode: TutorialModeId) => void;
  onCat: (catId: string) => void;
  onSit: (sitId: string) => void;
  onStep: (step: number) => void;
  onAnswerChange: (value: string) => void;
  onSubmit: (real: TutorialQuestion, title: string) => void;
  onSpeak: (text: string, rate: number, opts?: SpeakOptions) => void;
}

/**
 * 튜토리얼 학습 — 모드 > 카테고리 > 개념 > 연습 > 실전 5단계.
 * 개념은 한 대사씩 넘기며 보고(Prev/Next), 끝까지 보면 중요 표현·문법 설명이 열린다.
 * 한 레슨에 대화 세트가 여러 개면 '다른 대화로 바꾸기'로 개념·연습·실전을 통째로 바꾼다.
 */
export default function TutorialTab({
  mode,
  catId,
  sitId,
  step,
  answer,
  submitted,
  onMode,
  onCat,
  onSit,
  onStep,
  onAnswerChange,
  onSubmit,
  onSpeak,
}: TutorialTabProps) {
  const lesson = findLesson(mode, catId, sitId);
  const categories = categoriesForMode(mode);
  const feelLessons = mode === 'feel' ? lessonsForMode('feel') : [];
  const skipCategory = mode === 'feel';
  const sets: TutorialVariant[] = useMemo(() => (lesson ? lessonSets(lesson) : []), [lesson]);
  const [setIdx, setSetIdx] = useState(0);
  const current: TutorialVariant | null = sets.length ? sets[Math.min(setIdx, sets.length - 1)] : null;

  /* ---------- 개념: 한 대사씩 ---------- */
  const [lineIdx, setLineIdx] = useState(0);
  const [showKo, setShowKo] = useState(false);
  /* ---------- 실전: 질문 한국어 보기 ---------- */
  const [showQKo, setShowQKo] = useState(false);
  /* ---------- 연습: 문항별 고른 보기 ---------- */
  const [picks, setPicks] = useState<Record<number, number>>({});
  /* ---------- 개념: 전체 듣기(자동 재생) ---------- */
  const [playing, setPlaying] = useState(false);
  /** 재생 세대 — 정지하거나 화면이 바뀌면 올려서 진행 중인 타이머·콜백을 무효로 만든다 */
  const playRun = useRef(0);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lessonId = lesson ? lesson.id : '';
  useEffect(() => {
    setSetIdx(0);
    setLineIdx(0);
    setShowKo(false);
    setShowQKo(false);
    setPicks({});
  }, [lessonId]);

  const clearSafety = useCallback(() => {
    if (safetyRef.current !== null) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  /** 자동 재생을 멈춘다 (정지 버튼·대사 이동·다른 대화·화면 이동) */
  const stopPlay = useCallback(() => {
    playRun.current += 1;
    clearSafety();
    stopSpeak();
    setPlaying(false);
  }, [clearSafety]);

  /* 화면이 사라지면 읽던 음성도 멈춘다 */
  useEffect(
    () => () => {
      playRun.current += 1;
      clearSafety();
      stopSpeak();
    },
    [clearSafety],
  );

  const dialogLines = current ? current.dialog : [];
  const mySide = current ? meSide(current.roles) : 'A';

  /** idx 번째 대사부터 끝까지 차례로 읽는다 — 한 대사가 끝나면 다음 대사로 넘어간다 */
  const playFrom = useCallback(
    (idx: number, run: number) => {
      if (run !== playRun.current) return;
      if (!current || idx >= current.dialog.length) {
        setPlaying(false);
        clearSafety();
        return;
      }
      setLineIdx(idx);
      const line = current.dialog[idx];
      clearSafety();
      // 끝 이벤트가 오지 않는 기기를 위해 문장 길이만큼 기다렸다가 다음으로 넘긴다.
      safetyRef.current = setTimeout(() => {
        if (run !== playRun.current) return;
        playFrom(idx + 1, run);
      }, speechBudget(line.en) + 1200);
      onSpeak(line.en, 1, {
        onEnd: () => {
          if (run !== playRun.current) return;
          clearSafety();
          playFrom(idx + 1, run);
        },
        onError: () => {
          if (run === playRun.current) stopPlay();
        },
      });
    },
    [clearSafety, current, onSpeak, stopPlay],
  );

  const startPlay = useCallback(() => {
    if (!current || !current.dialog.length) return;
    playRun.current += 1;
    const run = playRun.current;
    setPlaying(true);
    setLineIdx(0);
    playFrom(0, run);
  }, [current, playFrom]);

  const quiz = useMemo(() => (current ? prepareTutorialQuiz(current.quiz) : []), [current]);
  const rightCount = quiz.filter((item, i) => picks[i] === item.answer).length;
  const answeredCount = Object.keys(picks).length;
  const dialogDone = Boolean(current) && lineIdx >= dialogLines.length - 1;

  /** 대화 세트 바꾸기 — 개념·연습·실전이 함께 바뀌고 대화 진행·고른 답은 처음으로 */
  const switchSet = () => {
    if (sets.length < 2) return;
    stopPlay();
    setSetIdx((prev) => (prev + 1) % sets.length);
    setLineIdx(0);
    setShowKo(false);
    setShowQKo(false);
    setPicks({});
  };

  const goNextStep = () => {
    stopPlay();
    const next = skipCategory && step === 1 ? 3 : Math.min(5, step + 1);
    onStep(next);
  };

  const goStep = (n: number) => {
    stopPlay();
    onStep(n);
  };

  const canNext = step === 1 ? Boolean(mode) : step === 2 ? Boolean(lesson) : true;

  const setSwitch = (compact: boolean) =>
    sets.length > 1 ? (
      <div className={'set-switch' + (compact ? ' is-compact' : '')}>
        <span className="set-count">
          대화 {Math.min(setIdx, sets.length - 1) + 1} / {sets.length}
        </span>
        <button className="btn soft set-btn" type="button" onClick={switchSet}>
          🔄 다른 대화로 바꾸기
        </button>
      </div>
    ) : null;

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
                onClick={() => goStep(n)}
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
      {step === 3 && current && (
        <>
          <div className="card course-card scene-card">
            <div className="scene-head">
              <SceneArt id={current.art} />
              <span className="type-badge scene-badge">{lesson ? lesson.catLabel : ''}</span>
            </div>
            <div className="scene-body">
              <p className="scene-title">{current.title}</p>
              <p className="scene-desc">{current.scene}</p>
            </div>

            {skipCategory && (
              <div className="course-list" style={{ marginTop: 10 }}>
                {feelLessons.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={'course-pick' + (lesson && lesson.id === l.id ? ' is-on' : '')}
                    onClick={() => onCat(l.id)}
                  >
                    <span aria-hidden="true">💭</span> {l.catLabel}
                  </button>
                ))}
              </div>
            )}

            {setSwitch(false)}

            <div className="dialog-head">
              <span className="dialog-progress" aria-live="polite">
                {Math.min(lineIdx, dialogLines.length - 1) + 1} / {dialogLines.length}
              </span>
              <div className="dialog-tools">
                <button
                  className={'btn soft dialog-play-btn' + (playing ? ' is-on' : '')}
                  type="button"
                  aria-pressed={playing}
                  onClick={() => (playing ? stopPlay() : startPlay())}
                >
                  {playing ? '⏹ 정지' : '▶ 전체 듣기'}
                </button>
                <button className="btn soft dialog-ko-btn" type="button" onClick={() => setShowKo((v) => !v)}>
                  {showKo ? '한국어 숨기기' : '한국어 보기'}
                </button>
              </div>
            </div>

            <div className="turn-dialog">
              {dialogLines.slice(0, lineIdx + 1).map((line, i) => {
                const isMe = line.who === mySide;
                const name = current.roles[line.who === 'B' ? 'b' : 'a'];
                const fresh = i === lineIdx;
                return (
                  <div key={i} className={'bubble-row' + (isMe ? ' is-me' : ' is-you') + (fresh ? ' is-fresh' : '')}>
                    <span className="bubble-who">{name}</span>
                    <div className="bubble">
                      <p className="bubble-en">{line.en}</p>
                      {showKo ? <p className="bubble-ko">{line.ko}</p> : null}
                      <button
                        className="bubble-play"
                        type="button"
                        aria-label="이 대사 듣기"
                        onClick={() => {
                          stopPlay();
                          onSpeak(line.en, 1);
                        }}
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
                onClick={() => {
                  stopPlay();
                  setLineIdx((v) => Math.max(0, v - 1));
                }}
              >
                ‹ Prev
              </button>
              <button
                className="btn primary"
                type="button"
                disabled={dialogDone}
                onClick={() => {
                  stopPlay();
                  setLineIdx((v) => Math.min(dialogLines.length - 1, v + 1));
                }}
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
                {current.notes.map((note, i) => (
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
      {step === 4 && current && (
        <div className="card course-card">
          <div className="course-head">
            <span className="type-badge">연습 · 객관식</span>
            <span className="course-scene">
              {answeredCount}/{quiz.length} 응답 · 정답 {rightCount}
            </span>
          </div>
          {setSwitch(true)}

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
      {step === 5 && current && (
        <>
          <div className="card course-card">
            <div className="course-head">
              <span className="type-badge">실전 · 응용 질문</span>
              <span className="course-scene">{current.title}</span>
            </div>
            {setSwitch(true)}

            <div className="exam-q-block">
              <div className="exam-q-tools">
                <button
                  className={'q-ico q-ko' + (showQKo ? ' is-on' : '')}
                  type="button"
                  aria-pressed={showQKo}
                  aria-label={showQKo ? '질문 한국어 숨기기' : '질문 한국어 보기'}
                  title={showQKo ? '한국어 숨기기' : '한국어 보기'}
                  onClick={() => setShowQKo((v) => !v)}
                >
                  한
                </button>
                <button
                  className="q-ico q-play"
                  type="button"
                  aria-label="질문 듣기"
                  title="질문 듣기"
                  onClick={() => onSpeak(current.real.qEn, 1)}
                >
                  🔊
                </button>
              </div>
              <p className="exam-q">{current.real.qEn}</p>
              {showQKo ? <p className="course-ko">{current.real.qKo}</p> : null}
            </div>

            <TranslateHelper onSpeak={onSpeak} onInsert={(en) => onAnswerChange(answer.trim() ? answer.replace(/\s+$/, '') + ' ' + en : en)} />

            <textarea
              className="answer-box exam-answer"
              value={answer}
              onChange={(e) => onAnswerChange(e.target.value)}
              placeholder="배운 표현을 넣어 영어로 답해 보세요. 제출하면 기록에 남아 피클에게 검토를 맡길 수 있어요."
              aria-label="튜토리얼 실전 답변"
            />

            <button className="btn primary full" type="button" onClick={() => onSubmit(current.real, current.title)} disabled={submitted}>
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
              <p className="exam-hint">제출한 답변은 사이드 메뉴(☰) → 기록 → 튜토리얼 답변에 쌓여요.</p>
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
            onClick={() => goStep(skipCategory && step === 3 ? 1 : step - 1)}
          >
            ‹ {skipCategory && step === 3 ? '모드' : STEP_LABELS[step - 2]} 단계로
          </button>
        </div>
      ) : null}
    </section>
  );
}
