import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  categoriesForMode,
  findLesson,
  lessonSets,
  meSide,
  OPIC_SITUATIONS_NEW,
  TUTORIAL_MODES,
  TUTORIAL_SOON_MODES,
  TUTORIAL_SOON_NOTE,
  type TutorialModeId,
  type TutorialQuestion,
  type TutorialVariant,
} from '../data/tutorial';
import { prepareTutorialQuiz } from '../lib/quiz';
import { speechBudget, stopSpeak, type SpeakOptions } from '../lib/tts';
import PracticeStage from './PracticeStage';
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
  const sets: TutorialVariant[] = useMemo(() => (lesson ? lessonSets(lesson) : []), [lesson]);
  const [setIdx, setSetIdx] = useState(0);
  /** 1단계에서 누른 ‘준비 중’ 메뉴 — 다음 단계로 넘어가지 않고 안내만 띄운다 */
  const [soonId, setSoonId] = useState<string | null>(null);
  const current: TutorialVariant | null = sets.length ? sets[Math.min(setIdx, sets.length - 1)] : null;

  /* ---------- 개념: 한 대사씩 ---------- */
  const [lineIdx, setLineIdx] = useState(0);
  const [showKo, setShowKo] = useState(false);
  /** 말풍선별 한국어 열림 — 값이 없으면 전체 '한' 상태를 따른다 (말풍선을 누르면 그 대사만) */
  const [lineKo, setLineKo] = useState<Record<number, boolean>>({});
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
    setLineKo({});
    setPicks({});
  }, [lessonId]);

  /** 말풍선 하나의 한국어 — 개별로 누른 값이 있으면 그 값, 없으면 전체 '한' */
  const koOf = (i: number) => (lineKo[i] === undefined ? showKo : lineKo[i]);
  /** 말풍선을 누르면 그 말풍선의 한국어만 열고 닫는다 */
  const toggleLineKo = (i: number) => setLineKo((prev) => ({ ...prev, [i]: !(prev[i] === undefined ? showKo : prev[i]) }));
  /** 전체 '한' — 켜고 끌 때 말풍선별로 눌러 둔 상태는 지우고 전체 값을 따른다 */
  const toggleAllKo = () => {
    setShowKo((v) => !v);
    setLineKo({});
  };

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
      setLineKo({});
      const line = current.dialog[idx];
      clearSafety();
      // 끝 이벤트가 오지 않는 기기를 위해 문장 길이만큼 기다렸다가 다음으로 넘긴다.
      safetyRef.current = setTimeout(() => {
        if (run !== playRun.current) return;
        playFrom(idx + 1, run);
      }, speechBudget(line.en) + 900);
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
    setLineKo({});
    playFrom(0, run);
  }, [current, playFrom]);

  const quiz = useMemo(() => (current ? prepareTutorialQuiz(current.quiz) : []), [current]);
  const dialogDone = Boolean(current) && lineIdx >= dialogLines.length - 1;

  /** 대화 세트 바꾸기 — 지금 세트를 뺀 나머지 중에서 무작위로 고른다.
      (개념·연습·실전이 함께 바뀌고 대화 진행·고른 답은 처음으로) */
  const switchSet = () => {
    if (sets.length < 2) return;
    stopPlay();
    setSetIdx((prev) => {
      const now = Math.min(prev, sets.length - 1);
      const others: number[] = [];
      for (let i = 0; i < sets.length; i += 1) if (i !== now) others.push(i);
      return others[Math.floor(Math.random() * others.length)] ?? now;
    });
    setLineIdx(0);
    setShowKo(false);
    setLineKo({});
    setPicks({});
  };

  const goNextStep = () => {
    stopPlay();
    onStep(Math.min(5, step + 1));
  };

  const goStep = (n: number) => {
    stopPlay();
    onStep(n);
  };

  const canNext = step === 1 ? Boolean(mode) : step === 2 ? Boolean(lesson) : true;

  /** 다른 대화로 바꾸기 — 전체 대화 개수는 보여 주지 않고 단추만 둔다 */
  /** 다른 대화로 바꾸기 — 모든 화면에서 아이콘 하나 (aria-label·title 로 뜻을 남긴다) */
  const setSwitch = (compact: boolean) =>
    sets.length > 1 ? (
      <div className={'set-switch' + (compact ? ' is-compact' : '')}>
        <button
          className={'q-ico set-btn' + (compact ? ' is-compact' : '')}
          type="button"
          aria-label="다른 대화로 바꾸기"
          title="다른 대화로 바꾸기"
          onClick={switchSet}
        >
          🔄
        </button>
      </div>
    ) : null;

  return (
    <section id="tab-course">
      {/* ---------- 스텝퍼 ---------- */}
      <ol className="stepper" aria-label="학습 단계">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const state = n === step ? ' is-now' : n < step ? ' is-done' : '';
          return (
            <li key={label} className={'step-unit' + state}>
              <button
                type="button"
                className="step-btn"
                aria-current={n === step ? 'step' : undefined}
                disabled={n > step}
                onClick={() => goStep(n)}
              >
                <span className="step-num">{n < step ? '✓' : n}</span>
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

          {/* 다른 방법으로 배우기 — 콘텐츠 준비 중, 메뉴만 먼저 보여 준다 */}
          <div className="mode-soon">
            <p className="mode-soon-h">다른 방법으로도 배워요</p>
            <div className="mode-cards mode-cards-soon">
              {TUTORIAL_SOON_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={'mode-card is-soon' + (soonId === m.id ? ' is-soon-on' : '')}
                  aria-describedby="modeSoonNote"
                  onClick={() => setSoonId(m.id)}
                >
                  <span className="mode-ico" aria-hidden="true">
                    {m.icon}
                  </span>
                  <b>{m.label}</b>
                  <i>{m.sub}</i>
                  <span className="mode-soon-badge">준비 중</span>
                </button>
              ))}
            </div>
            <p className="mode-soon-note" id="modeSoonNote" role="status" aria-live="polite">
              {soonId
                ? `${(TUTORIAL_SOON_MODES.find((m) => m.id === soonId) || TUTORIAL_SOON_MODES[0]).label} — ${TUTORIAL_SOON_NOTE}`
                : ''}
            </p>
          </div>
        </div>
      )}

      {/* ---------- 2단계: 카테고리 ---------- */}
      {step === 2 && mode && mode !== 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">{mode === 'feel' ? '어떤 느낌 흐름으로 연습할까요?' : '여행에서 만나는 상황'}</h2>
          <p className="course-sub">
            {mode === 'feel'
              ? '감정 흐름 · 아쉬움 · 주제 전환 중 하나를 고르면 그 흐름의 대화가 시작돼요.'
              : '10가지 상황 중 하나를 고르면 그 장면의 대화가 시작돼요.'}
          </p>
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
          <div className="card course-card scene-card is-art-bg">
            <div className="scene-art-bg" aria-hidden="true">
              <SceneArt id={current.art} />
            </div>
            <div className="scene-body">
              <p className="scene-title">{current.title}</p>
            </div>

            <div className="dialog-head">
              <span className="dialog-progress" aria-live="polite">
                {Math.min(lineIdx, dialogLines.length - 1) + 1} / {dialogLines.length}
              </span>
              <div className="dialog-tools">
                <button
                  className={'q-ico q-ko' + (showKo ? ' is-on' : '')}
                  type="button"
                  aria-pressed={showKo}
                  aria-label={showKo ? '한국어 숨기기' : '한국어 보기'}
                  title={showKo ? '한국어 숨기기' : '한국어 보기'}
                  onClick={toggleAllKo}
                >
                  한
                </button>
                <button
                  className={'q-ico dialog-play-btn' + (playing ? ' is-on' : '')}
                  type="button"
                  aria-pressed={playing}
                  aria-label={playing ? '전체 듣기 정지' : '전체 듣기'}
                  title={playing ? '전체 듣기 정지' : '전체 듣기'}
                  onClick={() => (playing ? stopPlay() : startPlay())}
                >
                  {playing ? '⏹' : '▶'}
                </button>
                {setSwitch(true)}
              </div>
            </div>

            <div className="turn-dialog">
              {dialogLines.slice(0, lineIdx + 1).map((line, i) => {
                const isMe = line.who === mySide;
                const name = current.roles[line.who === 'B' ? 'b' : 'a'];
                const fresh = i === lineIdx;
                const ko = koOf(i);
                return (
                  <div key={i} className={'bubble-row' + (isMe ? ' is-me' : ' is-you') + (fresh ? ' is-fresh' : '')}>
                    <span className="bubble-who">{name}</span>
                    <div
                      className={'bubble' + (ko ? ' is-ko-open' : '')}
                      role="button"
                      tabIndex={0}
                      aria-expanded={ko}
                      aria-label={line.en + ' — 한국어 ' + (ko ? '숨기기' : '보기')}
                      title={ko ? '한국어 숨기기' : '한국어 보기'}
                      onClick={() => toggleLineKo(i)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleLineKo(i);
                        }
                      }}
                    >
                      <p className="bubble-en">{line.en}</p>
                      {ko ? <p className="bubble-ko">{line.ko}</p> : null}
                      <span className="bubble-ko-hint" aria-hidden="true">
                        한
                      </span>
                      <button
                        className="bubble-play"
                        type="button"
                        aria-label="이 대사 듣기"
                        onKeyDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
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
                  setLineKo({});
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
                  setLineKo({});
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
          <div className="course-head exam-bar practice-top">
            {setSwitch(true)}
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
      {step === 5 && current && (
        <>
          <PracticeStage
            left={<span className="type-badge">실전 · 응용 질문</span>}
            question={current.real}
            onAnother={sets.length > 1 ? switchSet : undefined}
            answer={answer}
            submitted={submitted}
            onAnswerChange={onAnswerChange}
            onSubmit={() => onSubmit(current.real, current.title)}
            onSpeak={onSpeak}
            aiPrompt="영어스피킹 튜토리얼에서 방금 제출한 실전 답변을 피클이 검토해 줘"
            hint="제출한 답변은 사이드 메뉴(☰) → 기록 → 튜토리얼 답변에 쌓여요."
          />
        </>
      )}

      {/* ---------- 단계 이동 ---------- */}
      {step < 5 ? (
        <div className="course-next">
          <button className="btn primary full" type="button" onClick={goNextStep} disabled={!canNext}>
            {step === 1
              ? '다음 단계 · 카테고리 고르기 →'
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
            onClick={() => goStep(step - 1)}
          >
            ‹ {STEP_LABELS[step - 2]} 단계로
          </button>
        </div>
      ) : null}
    </section>
  );
}
