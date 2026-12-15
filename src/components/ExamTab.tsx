import PracticeStage from './PracticeStage';
import { FEEL_CATEGORIES, TOUR_CATEGORIES, TUTORIAL_MODES, categoriesForMode } from '../data/tutorial';
import type { TutorialModeId, TutorialQuestion } from '../data/tutorial';
import type { ExamFeedback } from '../lib/types';

/** 실전 모드가 다루는 모드 — 기본 콘텐츠가 있는 세 모드(관광 · 느낌 · OPIC). 노래와 내 다이얼로그 모드는 뺀다 */
const EXAM_MODES = TUTORIAL_MODES.filter((m) => m.builtin && m.id !== 'song');

const STEP_LABELS = ['모드', '카테고리', '실전'];

interface ExamTabProps {
  mode: TutorialModeId;
  onMode: (mode: TutorialModeId) => void;
  step: number;
  onStep: (step: number) => void;
  catId: string;
  onCat: (catId: string) => void;
  question: TutorialQuestion;
  answer: string;
  submitted: boolean;
  feedback: ExamFeedback | null;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
  onNext: () => void;
  /** '🔄 질문 바꾸기' — 같은 카테고리의 다른 질문 하나 (v3.3.0) */
  onChangeQuestion: () => void;
  /** 그 카테고리에 있는 질문 수 — 버튼 옆 작은 숫자 */
  questionCount: number;
  onSpeak: (text: string, rate: number) => void;
}

/**
 * 실전 모드 — 튜토리얼 학습과 같은 모드 → 카테고리 → 실전 3단계, 같은 카드·스텝퍼·하단 바.
 * v3.3.0 — 카테고리를 고르면 **그 카테고리의 질문 50개** 중 하나가 나오고,
 * 화면 위 '🔄 질문 바꾸기'를 누르면 다른 화면 상태는 그대로 둔 채 질문만 바뀐다.
 * 복습장 별표(☆) 버튼은 없앴다.
 */
export default function ExamTab({
  mode,
  onMode,
  step,
  onStep,
  catId,
  onCat,
  question,
  answer,
  submitted,
  feedback,
  onAnswerChange,
  onSubmit,
  onRetry,
  onNext,
  onChangeQuestion,
  questionCount,
  onSpeak,
}: ExamTabProps) {
  const categories = mode === 'opic' ? categoriesForMode('opic') : mode === 'feel' ? FEEL_CATEGORIES : TOUR_CATEGORIES;
  const heading = mode === 'feel' ? '어떤 느낌 흐름으로 연습할까요?' : mode === 'opic' ? '어떤 질문 유형으로 연습할까요?' : '어떤 상황으로 연습할까요?';

  return (
    <section id="tab-exam">
      <ol className="stepper" aria-label="실전 단계">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const state = n === step ? ' is-now' : n < step ? ' is-done' : '';
          return (
            <li key={label} className={'step-unit' + state}>
              <button type="button" className="step-btn" aria-current={n === step ? 'step' : undefined} disabled={n > step} onClick={() => onStep(n)}>
                <span className="step-num">{n < step ? '✓' : n}</span>
                <span className="step-lb">{label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* 1단계 — 모드 (튜토리얼 학습과 같은 카드) */}
      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">어떤 상황으로 연습할까요?</h2>
          <div className="mode-cards">
            {EXAM_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={'mode-card' + (mode === m.id ? ' is-on' : '')}
                onClick={() => {
                  if (mode === m.id) {
                    onStep(2);
                    return;
                  }
                  onMode(m.id);
                }}
              >
                <span className="mode-ico" aria-hidden="true">
                  {m.icon}
                </span>
                <b>{m.label}</b>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2단계 — 카테고리 (부제 없이 아이콘·이름만) */}
      {step === 2 && (
        <div className="card course-card">
          <h2 className="course-h">{heading}</h2>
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
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3단계 — 실전: 튜토리얼 실전과 같은 PracticeStage */}
      {step === 3 && (
        <PracticeStage
          question={question}
          answer={answer}
          submitted={submitted}
          onAnswerChange={onAnswerChange}
          onSubmit={onSubmit}
          onSpeak={onSpeak}
          onChangeQuestion={onChangeQuestion}
          questionCount={questionCount}
          savedNote="✓ 실전 기록에 저장했어요 — 질문 · 내 답변 · 카테고리 · 날짜를 함께 남겼어요."
          aiPrompt="영어스피킹 실전 모드에서 방금 제출한 답변을 더 자연스럽게 다듬어 줘"
          hint="제출한 답변과 피드백은 사이드 메뉴(☰) → 기록 → 실전 기록에 쌓여요."
        >
          {submitted && feedback ? (
            <div className="exam-fb">
              <section className="fb-group good" aria-label="잘한 점">
                <h4>
                  <span className="fb-num">①</span> 잘한 점
                </h4>
                <ul>
                  {feedback.good.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>

              <section className="fb-group weak" aria-label="아쉬운 점">
                <h4>
                  <span className="fb-num">②</span> 아쉬운 점
                </h4>
                <ul>
                  {(feedback.weak.length ? feedback.weak : ['눈에 띄는 아쉬운 점은 없어요.']).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>

              <section className="fb-group fix" aria-label="보완점">
                <h4>
                  <span className="fb-num">③</span> 보완점
                </h4>
                <ul>
                  {feedback.fix.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>

              <div className="exam-result-meta">
                {feedback.wordCount}단어 · 오류 {feedback.errorCount} · 주의 {feedback.warnCount} · 기록에 저장했어요
              </div>

              <div className="exam-actions">
                <button className="btn" onClick={onRetry}>
                  다시 쓰기
                </button>
                <button className="btn primary" onClick={onNext}>
                  다음 질문 ›
                </button>
              </div>
            </div>
          ) : null}
        </PracticeStage>
      )}

      {/* 단계 이동 — 튜토리얼 학습과 같은 한 줄 반반, 화면 아래에 붙어 있다 */}
      <div className="course-stepbar">
        <button className="btn stepbar-btn course-btn-prev" type="button" onClick={() => onStep(step - 1)} disabled={step <= 1}>
          ← 이전 단계
        </button>
        {step === 3 ? (
          <button className="btn primary stepbar-btn course-btn-next" type="button" onClick={onChangeQuestion}>
            다른 질문 →
          </button>
        ) : (
          <button className="btn primary stepbar-btn course-btn-next" type="button" onClick={() => onStep(step + 1)} disabled={step >= 3}>
            다음 단계 →
          </button>
        )}
      </div>
    </section>
  );
}
