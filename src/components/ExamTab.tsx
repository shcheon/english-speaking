import { useState } from 'react';
import PracticeStage, { type AiState } from './PracticeStage';
import OpicSurveyDialog from './OpicSurveyDialog';
import { loadOpicSurvey, surveySummary, type OpicSurveyAnswers } from '../lib/opicSurvey';
import { EXAM_MODES, FEEL_CATEGORIES, TOUR_CATEGORIES, categoriesForMode } from '../data/tutorial';
import type { TutorialModeId, TutorialQuestion } from '../data/tutorial';
import type { ExamFeedback } from '../lib/types';

/**
 * 실전 모드가 다루는 모드 — 질문 은행이 있는 세 모드(관광 · 느낌 · OPIC), data/tutorial.ts 의 EXAM_MODES.
 * 노래 · 영화 · 애니메이션 · 동화는 튜토리얼 학습에서만 다룬다 (v3.5.0)
 * v3.6.1 — 튜토리얼 학습은 관광 + 느낌을 생활영어로 합쳤지만, 실전 질문 은행은 관광·느낌이
 * 따로 있어 실전 모드는 세 모드를 그대로 둔다.
 */

const STEP_LABELS = ['유형', '카테고리', '실전'];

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
  /** ✨ AI에게 검토 받기 (v3.4.0) */
  ai: AiState;
  onAiReview: () => void;
  onOpenSettings: () => void;
  promptText: string;
}

/**
 * 실전 모드 — 튜토리얼 학습과 같은 모드 → 카테고리 → 실전 3단계, 같은 카드·스텝퍼·하단 바.
 * v3.3.0 — 카테고리를 고르면 **그 카테고리의 질문 50개** 중 하나가 나오고,
 * 화면 위 '🔄 질문 바꾸기'를 누르면 다른 화면 상태는 그대로 둔 채 질문만 바뀐다.
 * 복습장 별표(☆) 버튼은 없앴다.
 * v3.4.0 — 제출하면 저장 확인과 `✨ AI에게 검토 받기` 버튼만 나온다. 잘한 점 · 못한 점 ·
 * 보완점은 그 버튼으로 AI 검토를 받았을 때 PracticeStage 아래에 붙는다.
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
  ai,
  onAiReview,
  onOpenSettings,
  promptText,
}: ExamTabProps) {
  const categories =
    mode === 'opic'
      ? categoriesForMode('opic')
      : mode === 'feel'
        ? FEEL_CATEGORIES
        : mode === 'tour'
          ? TOUR_CATEGORIES
          : categoriesForMode(mode);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [survey, setSurvey] = useState<OpicSurveyAnswers | null>(() => loadOpicSurvey());
  const heading =
    mode === 'feel'
      ? '어떤 느낌 흐름으로 연습할까요?'
      : mode === 'opic'
        ? '어떤 질문 유형으로 연습할까요?'
        : mode === 'tour'
          ? '어떤 상황으로 연습할까요?'
          : '어떤 장면으로 연습할까요?';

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
          {mode === 'opic' ? (
            <div className="opic-survey-bar">
              <div className="opic-survey-bar-txt">
                <b>🎯 OPIc 배경 설문</b>
                {survey ? surveySummary(survey) : '실제 시험처럼 설문에 답하면 내 유형에 맞는 질문이 나와요.'}
              </div>
              <button className="btn soft" type="button" onClick={() => setSurveyOpen(true)}>
                {survey ? '설문 다시 하기' : '설문 설정하기'}
              </button>
            </div>
          ) : null}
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
          progress={70}
          question={question}
          answer={answer}
          submitted={submitted}
          onAnswerChange={onAnswerChange}
          onSubmit={onSubmit}
          onSpeak={onSpeak}
          onChangeQuestion={onChangeQuestion}
          questionCount={questionCount}
          savedNote="✓ 실전 기록에 저장했어요 — 질문 · 내 답변 · 카테고리 · 날짜를 함께 남겼어요."
          hint="제출한 답변은 사이드 메뉴(☰) → 기록 → 실전 기록에 쌓여요."
          ai={ai}
          onAiReview={onAiReview}
          onOpenSettings={onOpenSettings}
          promptText={promptText}
        >
          {submitted ? (
            <div className="exam-fb">
              <div className="exam-result-meta">
                {feedback ? `${feedback.wordCount}단어 · 기록에 저장했어요` : '기록에 저장했어요'}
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

      {surveyOpen ? (
        <OpicSurveyDialog
          onClose={() => setSurveyOpen(false)}
          onSaved={(answers) => {
            setSurvey(answers);
            /* 설문이 바뀌면 맞춤 질문으로 새로 뽑는다 */
            onChangeQuestion();
          }}
        />
      ) : null}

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
