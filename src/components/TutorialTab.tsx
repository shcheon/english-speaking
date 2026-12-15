import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { lineNote } from '../lib/line-note';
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
  /** 노래처럼 등록된 구글 계정만 볼 수 있는 모드가 지금 잠겨 있는지 (v3.0.0) */
  songLocked: boolean;
  /** 로그인한 계정 이메일 — 잠금 안내에 쓴다 */
  signedInEmail: string | null;
  /** 잠금 안내에서 ⚙️ 설정으로 보낸다 */
  onOpenSettings: () => void;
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
  songLocked,
  signedInEmail,
  onOpenSettings,
}: TutorialTabProps) {
  const lesson = findLesson(mode, catId, sitId);
  const categories = categoriesForMode(mode);
  const sets: TutorialVariant[] = useMemo(() => (lesson ? lessonSets(lesson) : []), [lesson]);
  const [setIdx, setSetIdx] = useState(0);
  /** 1단계에서 누른 ‘준비 중’ 메뉴 — 다음 단계로 넘어가지 않고 안내만 띄운다 */
  const [soonId, setSoonId] = useState<string | null>(null);
  /** 1단계에서 잠긴 노래 모드를 눌렀을 때 — 로그인 안내를 띄운다 */
  const [lockOpen, setLockOpen] = useState(false);
  const current: TutorialVariant | null = sets.length ? sets[Math.min(setIdx, sets.length - 1)] : null;

  /* ---------- 개념: 한 대사씩 ---------- */
  const [lineIdx, setLineIdx] = useState(0);
  /** 말풍선별 열림 — 누르면 그 대사 안에 한글 해석 + 배울 점이 펼쳐진다 */
  const [lineOpen, setLineOpen] = useState<Record<number, boolean>>({});
  /** 대화 목록 스크롤 상자 — 현재 대사가 보이도록 따라 내린다 */
  const dialogBox = useRef<HTMLDivElement | null>(null);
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
    setLineOpen({});
    setPicks({});
  }, [lessonId]);

  /** 말풍선 하나가 열려 있는지 — 누를 때마다 뒤집힌다 (한글 + 배울 점) */
  const openOf = (i: number) => Boolean(lineOpen[i]);
  const toggleLine = (i: number) => setLineOpen((prev) => ({ ...prev, [i]: !prev[i] }));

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
      setLineOpen({});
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
    setLineOpen({});
    playFrom(0, run);
  }, [current, playFrom]);

  const quiz = useMemo(() => (current ? prepareTutorialQuiz(current.quiz) : []), [current]);
  const atLastLine = Boolean(current) && lineIdx >= dialogLines.length - 1;
  /* v3.0.0 — 개념 화면 아래 '중요 표현·문법' 카드는 없앴다.
     설명은 말풍선을 눌렀을 때 그 안에서만(한글 해석 + 파란 설명) 보여 준다. */
  /* v3.0.1 — 노래도 다른 모드와 똑같이 1번째 줄부터 한 줄씩 펼친다.
     (가사가 길다고 처음부터 전부 펼치던 예외 분기를 없앴다) */
  const shownCount = lineIdx + 1;

  /* 대화가 길어 상자 안에서 스크롤될 때 — 지금 대사가 보이도록 따라 내린다 */
  useEffect(() => {
    const box = dialogBox.current;
    if (!box) return;
    const fresh = box.querySelector('.is-fresh') as HTMLElement | null;
    if (!fresh) return;
    const top = fresh.offsetTop - box.clientHeight / 2;
    if (top > 0) box.scrollTop = top;
  }, [lineIdx]);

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
    setLineOpen({});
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
            {TUTORIAL_MODES.map((m) => {
              const locked = m.id === 'song' && songLocked;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={'mode-card' + (mode === m.id ? ' is-on' : '') + (locked ? ' is-locked' : '')}
                  aria-describedby={locked && lockOpen ? 'modeLockNote' : undefined}
                  onClick={() => {
                    if (locked) {
                      setSoonId(null);
                      setLockOpen(true);
                      return;
                    }
                    setLockOpen(false);
                    onMode(m.id);
                  }}
                >
                  <span className="mode-ico" aria-hidden="true">
                    {m.icon}
                  </span>
                  <b>{m.label}</b>
                  <i>{m.sub}</i>
                  {locked ? (
                    <span className="mode-lock-badge" aria-hidden="true">
                      🔒
                    </span>
                  ) : null}
                </button>
              );
            })}

            {/* 콘텐츠 준비 중인 4개도 같은 목록에 이어서 — 배지로만 구분한다 */}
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

          {/* 노래 = 저작권 콘텐츠 — 등록된 구글 계정으로 로그인해야 열린다 */}
          {lockOpen && songLocked ? (
            <div className="mode-lock" id="modeLockNote" role="status" aria-live="polite">
              <b className="mode-lock-h">🔒 등록된 구글 계정만 볼 수 있는 콘텐츠예요.</b>
              {signedInEmail ? (
                <p className="mode-lock-p">
                  {signedInEmail} 계정은 아직 등록 명단에 없어요. ⚙️ 설정에서 등록된 구글 계정으로 로그인해 주세요.
                </p>
              ) : (
                <p className="mode-lock-p">⚙️ 설정에서 구글 로그인해 주세요.</p>
              )}
              <button type="button" className="mode-lock-btn" onClick={onOpenSettings}>
                ⚙️ 설정에서 구글 로그인
              </button>
            </div>
          ) : null}
        </div>
      )}

      {/* ---------- 2단계: 카테고리 ---------- */}
      {step === 2 && mode && mode !== 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">
            {mode === 'feel' ? '어떤 느낌 흐름으로 연습할까요?' : mode === 'song' ? '어떤 곡으로 연습할까요?' : '여행에서 만나는 상황'}
          </h2>
          <p className="course-sub">
            {mode === 'feel'
              ? '감정 흐름 · 아쉬움 · 주제 전환 중 하나를 고르면 그 흐름의 대화가 시작돼요.'
              : mode === 'song'
                ? '곡을 고르면 파트별 가사를 한 줄씩 보며 표현을 익혀요. 가사는 학습할 구절만 짧게 인용했어요.'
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

            {/* 한 줄 — 왼쪽: 상황 설명·제목 / 오른쪽: ▶⏹ 전체 듣기 · 🔄 다른 대화 */}
            <div className="scene-top">
              <div className="scene-top-txt">
                <p className="scene-title">{current.title}</p>
                <span className="dialog-progress" aria-live="polite">
                  {Math.min(lineIdx, dialogLines.length - 1) + 1} / {dialogLines.length}
                </span>
              </div>
              <div className="dialog-tools">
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

            <div className="turn-dialog is-scroll" ref={dialogBox}>
              {dialogLines.slice(0, shownCount).map((line, i) => {
                const isMe = line.who === mySide;
                const name = current.roles[line.who === 'B' ? 'b' : 'a'];
                const fresh = i === lineIdx;
                const open = openOf(i);
                const note = lineNote(line);
                const partBefore = line.part && line.part !== (i > 0 ? dialogLines[i - 1].part : undefined);
                return (
                  <Fragment key={i}>
                    {partBefore ? (
                      <p className="lyric-part">
                        <span>{line.part}</span>
                      </p>
                    ) : null}
                    <div
                      className={'bubble-row' + (isMe ? ' is-me' : ' is-you') + (fresh ? ' is-fresh' : '') + (open ? ' is-open' : '')}
                      data-line-open={open ? 'true' : 'false'}
                    >
                      <span className="bubble-who">{name}</span>
                      <div
                        className={'bubble' + (open ? ' is-ko-open' : '')}
                        role="button"
                        tabIndex={0}
                        aria-expanded={open}
                        aria-label={line.en + ' — 해설 ' + (open ? '접기' : '보기')}
                        title={open ? '해설 접기' : '한글 해석과 배울 점 보기'}
                        onClick={() => toggleLine(i)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleLine(i);
                          }
                        }}
                      >
                        <p className="bubble-en">{line.en}</p>
                        {open ? (
                          <>
                            <p className="bubble-ko">{line.ko}</p>
                            <p className="bubble-note">
                              <span className="bubble-note-tag">{note.tag}</span>
                              {note.text}
                            </p>
                          </>
                        ) : null}
                        <span className="bubble-ko-hint" aria-hidden="true">
                          해설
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
                  </Fragment>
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
                  setLineOpen({});
                  setLineIdx((v) => Math.max(0, v - 1));
                }}
              >
                ‹ Prev
              </button>
              <button
                className="btn primary"
                type="button"
                disabled={atLastLine}
                onClick={() => {
                  stopPlay();
                  setLineOpen({});
                  setLineIdx((v) => Math.min(dialogLines.length - 1, v + 1));
                }}
              >
                Next ›
              </button>
            </div>
          </div>

        </>
      )}

      {/* ---------- 4단계: 연습 ---------- */}
      {step === 4 && current && (
        <div className="card course-card">
          <div className="turn-quiz-wrap is-scroll">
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
        </div>
      )}

      {/* ---------- 5단계: 실전 ---------- */}
      {step === 5 && current && (
        <PracticeStage
          question={current.real}
          answer={answer}
          submitted={submitted}
          onAnswerChange={onAnswerChange}
          onSubmit={() => onSubmit(current.real, current.title)}
          onSpeak={onSpeak}
          aiPrompt="영어스피킹 튜토리얼에서 방금 제출한 실전 답변을 피클이 검토해 줘"
          hint="제출한 답변은 사이드 메뉴(☰) → 기록 → 튜토리얼 답변에 쌓여요."
        />
      )}

      {/* ---------- 단계 이동 — 한 줄 반반, 화면 아래에 붙어 있다 ---------- */}
      <div className="course-stepbar">
        <button className="btn stepbar-btn course-btn-prev" type="button" onClick={() => goStep(step - 1)} disabled={step <= 1}>
          ← 이전 단계
        </button>
        <button className="btn primary stepbar-btn course-btn-next" type="button" onClick={goNextStep} disabled={step >= 5 || !canNext}>
          다음 단계 →
        </button>
      </div>
    </section>
  );
}
