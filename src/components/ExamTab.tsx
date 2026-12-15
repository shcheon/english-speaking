import PracticeStage from './PracticeStage';
import { FEEL_CATEGORIES, TOUR_CATEGORIES, TUTORIAL_MODES, categoriesForMode } from '../data/tutorial';
import { OPIC_SITUATIONS_NEW } from '../data/tutorial-opic';
import type { TutorialModeId, TutorialQuestion } from '../data/tutorial';
import type { ExamFeedback } from '../lib/types';

const STEP_LABELS = ['모드', '카테고리', '실전'];

interface ExamTabProps {
  mode: TutorialModeId;
  onMode: (mode: TutorialModeId) => void;
  step: number;
  onStep: (step: number) => void;
  catId: string;
  sitId: string;
  onCat: (catId: string) => void;
  onSit: (sitId: string) => void;
  /** 지금 고른 조합의 레슨 이름 (실전 상단 배지에 쓴다) */
  catLabel: string;
  question: TutorialQuestion;
  /** 모범 답변 — 튜토리얼 문제에는 없어서 비어 있다 */
  model?: { en: string; ko: string };
  answer: string;
  submitted: boolean;
  feedback: ExamFeedback | null;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onRetry: () => void;
  onAnother: () => void;
  onNext: () => void;
  starred: boolean;
  onToggleStar: () => void;
  onSpeak: (text: string, rate: number) => void;
}

/**
 * 실전 모드 — 튜토리얼 학습과 같은 모드 → 카테고리 → 실전 3단계.
 * 실전 화면은 PracticeStage(튜토리얼 실전과 같은 컴포넌트)를 그대로 쓴다.
 * 제출하면 기록 → 실전 기록에 쌓이고, 아래에 ① 잘한 점 ② 아쉬운 점 ③ 보완점이 붙는다.
 */
export default function ExamTab({
  mode,
  onMode,
  step,
  onStep,
  catId,
  sitId,
  onCat,
  onSit,
  catLabel,
  question,
  model,
  answer,
  submitted,
  feedback,
  onAnswerChange,
  onSubmit,
  onRetry,
  onAnother,
  onNext,
  starred,
  onToggleStar,
  onSpeak,
}: ExamTabProps) {
  const categories = mode === 'opic' ? categoriesForMode('opic') : mode === 'feel' ? FEEL_CATEGORIES : TOUR_CATEGORIES;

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

      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">어떤 상황으로 연습할까요?</h2>
          <div className="mode-cards">
            {TUTORIAL_MODES.map((m) => (
              <button key={m.id} type="button" className={'mode-card' + (mode === m.id ? ' is-on' : '')} onClick={() => onMode(m.id)}>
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

      {step === 2 && mode !== 'opic' && (
        <div className="card course-card">
          <h2 className="course-h">{mode === 'feel' ? '어떤 느낌 흐름으로 연습할까요?' : '여행에서 만나는 상황'}</h2>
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
          <h3 className="cat-group-h">질문 유형</h3>
          <div className="course-list">
            {categories.map((c) => (
              <button key={c.id} type="button" className={'course-pick' + (catId === c.id ? ' is-on' : '')} onClick={() => onCat(c.id)}>
                <span aria-hidden="true">{c.icon}</span> {c.label}
              </button>
            ))}
          </div>
          <h3 className="cat-group-h">상황</h3>
          <div className="course-list">
            {OPIC_SITUATIONS_NEW.map((s) => (
              <button key={s.id} type="button" className={'course-pick' + (sitId === s.id ? ' is-on' : '')} onClick={() => onSit(s.id)}>
                <span aria-hidden="true">{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
          <div className="course-next" style={{ marginTop: 12 }}>
            <button className="btn primary full" type="button" onClick={() => onStep(3)}>
              실전 문제 보기 →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <PracticeStage
          left={<span className="type-badge">실전 · {catLabel}</span>}
          question={question}
          onAnother={onAnother}
          anotherLabel="다른 문제로 바꾸기"
          rightExtra={
            <button className={'q-ico star-ico' + (starred ? ' is-on' : '')} type="button" aria-label="복습장에 담기" title="복습장에 담기" onClick={onToggleStar}>
              {starred ? '★' : '☆'}
            </button>
          }
          answer={answer}
          submitted={submitted}
          onAnswerChange={onAnswerChange}
          onSubmit={onSubmit}
          onSpeak={onSpeak}
          savedNote="✓ 실전 기록에 저장했어요 — 질문 · 내 답변 · 카테고리 · 날짜를 함께 남겼어요."
          aiPrompt="영어스피킹 실전 모드에서 방금 제출한 답변을 더 자연스럽게 다듬어 줘"
          hint="제출한 답변과 피드백은 사이드 메뉴(☰) → 기록 → 실전 기록에 쌓여요."
        >
          {submitted && feedback ? (
            <div className="exam-fb">
              {model && model.en ? (
                <div className="exam-model">
                  <div className="exam-model-head">
                    <strong>모범 답변과 비교</strong>
                    <button className="btn soft" style={{ padding: '5px 9px', fontSize: 11.5 }} onClick={() => onSpeak(model.en, 1)}>
                      🔊
                    </button>
                  </div>
                  <p className="exam-model-en">{model.en}</p>
                  <p className="exam-model-ko">{model.ko}</p>
                </div>
              ) : null}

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

      {step > 1 ? (
        <div className="course-back">
          <button className="counter-btn" type="button" onClick={() => onStep(step - 1)}>
            ‹ {STEP_LABELS[step - 2]} 단계로
          </button>
        </div>
      ) : null}
    </section>
  );
}
