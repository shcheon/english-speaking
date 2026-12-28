import { useEffect, useState } from 'react';
import PracticeStage, { type AiState } from './PracticeStage';
import OpicSurveyDialog from './OpicSurveyDialog';
import { loadOpicSurvey, surveyGroups, type OpicSurveyAnswers } from '../lib/opicSurvey';
import { EXAM_MODES, categoriesForMode } from '../data/tutorial';
import type { TutorialModeId, TutorialQuestion } from '../data/tutorial';
import type { ExamFeedback } from '../lib/types';

/**
 * 실전 모드가 다루는 유형 — 생활영어 · OPIC 시험 두 개, data/tutorial.ts 의 EXAM_MODES (v3.6.22).
 * 생활영어는 관광여행 + 느낌·경험 카테고리와 질문 은행을 합쳐 보여 준다.
 * 노래 · 영화 · 애니메이션 · 동화는 튜토리얼 학습에서만 다룬다 (v3.5.0)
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
  /** 실전 OPIc 시험 세트 진행 상태 (v3.6.15) — 시간 카운팅 기준 시각 포함 */
  opicExam: { no: number; total: number; type: string; topic: string; startedAt: number; questionAt: number } | null;
  /** 시험 세트 시작 — 설문이 없으면 false */
  onStartOpicExam: () => boolean;
  onOpicSurveySaved: () => void;
}

function fmtClock(ms: number): string {
  const sec = Math.max(0, Math.floor(ms / 1000));
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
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
  opicExam,
  onStartOpicExam,
  onOpicSurveySaved,
}: ExamTabProps) {
  /* 시간 카운팅 — 실전 OPIc 시험 세트에서 1초마다 다시 그린다 */
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    if (!opicExam || step !== 3) return;
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [opicExam, step]);
  /* 생활영어(life)는 관광 + 느낌·경험 카테고리(내 카테고리 포함)를 합친 목록 */
  const categories = categoriesForMode(mode);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [survey, setSurvey] = useState<OpicSurveyAnswers | null>(() => loadOpicSurvey());
  /* v3.6.16 — 튜토리얼에서 설문을 바꿨을 수 있어 OPIc 화면에 들어올 때마다 최신 설문을 다시 읽는다 */
  useEffect(() => {
    if (mode === 'opic' && step === 2) setSurvey(loadOpicSurvey());
  }, [mode, step]);
  const heading = mode === 'opic' ? 'OPIc 시험 세트' : '어떤 상황으로 연습할까요?';

  return (
    <section id="tab-exam">
      <ol className="stepper" aria-label="실전 단계">
        {STEP_LABELS.map((rawLabel, i) => {
          /* v3.6.16 — OPIc은 카테고리 선택이 없어 2단계를 '시험 세트'로 부른다 */
          const label = mode === 'opic' && i === 1 ? '시험 세트' : rawLabel;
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

      {/* 1단계 — 유형 (튜토리얼 학습과 같은 1열 리스트: 왼쪽 아이콘 · 이름 · 오른쪽 ›) */}
      {step === 1 && (
        <div className="card course-card">
          <h2 className="course-h">어떤 상황으로 연습할까요?</h2>
          <div className="mode-cards" role="list">
            {EXAM_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="listitem"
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
                <span className="mode-txt">
                  <b>{m.label}</b>
                </span>
                <span className="mode-chev" aria-hidden="true">
                  ›
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2단계 — 카테고리 (튜토리얼 학습과 같은 1열 리스트: 왼쪽 아이콘 · 이름 · 오른쪽 ›) */}
      {step === 2 && (
        <div className="card course-card">
          <h2 className="course-h">{heading}</h2>
          {mode === 'opic' ? (
            <div className="opic-survey-bar">
              <div className="opic-survey-bar-head">
                <b>🎯 OPIc 배경 설문</b>
                <button className="btn soft opic-survey-redo" type="button" onClick={() => setSurveyOpen(true)}>
                  {survey ? '설문 다시 하기' : '설문 설정하기'}
                </button>
              </div>
              {survey ? (
                <dl className="opic-survey-groups">
                  {surveyGroups(survey).map((g) => (
                    <div key={g.label} className="opic-survey-group">
                      <dt>{g.label}</dt>
                      <dd>
                        {g.values.map((v) => (
                          <span key={v} className="opic-survey-chip">{v}</span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="opic-survey-empty">실제 시험처럼 설문에 답하면 내 유형에 맞는 질문이 나와요.</p>
              )}
            </div>
          ) : null}
          {mode === 'opic' ? (
            <div className="opic-set-box">
              <p className="opic-set-lead">
                {survey
                  ? `난이도 ${(survey.difficulty || ['5'])[0]} · 총 ${Number((survey.difficulty || ['5'])[0]) <= 2 ? 12 : 15}문항 — 배경 설문에 맞춰 실제 시험 순서대로 출제되고, 난이도에 따라 질문 깊이도 달라져요. 시작할 때마다 배경 설문을 기준으로 다시 출제돼요. 전체 40분 카운팅과 문항별 시간이 함께 표시돼요.`
                  : '먼저 배경 설문을 하면, 고른 항목에 맞춰 실제 시험 순서대로 질문이 출제돼요.'}
              </p>
              <ol className="opic-set-seq" aria-label="출제 순서">
                <li>Q1 자기소개</li>
                <li>Q2~4 설문 주제 콤보 (묘사·루틴·과거 경험)</li>
                <li>Q5~7 설문 주제 콤보</li>
                <li>Q8~10 돌발 주제 콤보</li>
                <li>Q11~13 롤플레이 (질문하기·문제 해결·관련 경험)</li>
                {survey && Number((survey.difficulty || ['5'])[0]) > 2 ? <li>Q14 비교·변화 · Q15 사회 이슈</li> : null}
              </ol>
            </div>
          ) : (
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
                <span className="mode-chev" aria-hidden="true">
                  ›
                </span>
              </button>
            ))}
          </div>
          )}
        </div>
      )}

      {/* 3단계 — 실전: 튜토리얼 실전과 같은 PracticeStage */}
      {step === 3 && mode === 'opic' && opicExam ? (
        <div className="opic-timer-bar" role="timer" aria-label="시험 시간">
          <span className="opic-timer-q">
            Q{opicExam.no}/{opicExam.total} · {opicExam.type} · {opicExam.topic}
          </span>
          <span>이 문항 {fmtClock(nowMs - opicExam.questionAt)}</span>
          <span>전체 {fmtClock(nowMs - opicExam.startedAt)}</span>
          <span className={40 * 60 * 1000 - (nowMs - opicExam.startedAt) < 0 ? 'is-over' : ''}>
            남은 시간 {fmtClock(40 * 60 * 1000 - (nowMs - opicExam.startedAt))}
          </span>
        </div>
      ) : null}
      {step === 3 && (
        <PracticeStage
          progress={opicExam ? Math.round((opicExam.no / opicExam.total) * 100) : 70}
          question={question}
          answer={answer}
          submitted={submitted}
          onAnswerChange={onAnswerChange}
          onSubmit={onSubmit}
          onSpeak={onSpeak}
          onChangeQuestion={onChangeQuestion}
          questionCount={questionCount}
          savedNote="✓ 실전 기록에 저장했어요 — 질문 · 내 답변 · 카테고리 · 날짜를 함께 남겼어요."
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
                  {opicExam && opicExam.no >= opicExam.total ? '세트 마치기 ✓' : '다음 질문 ›'}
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
            /* 설문이 바뀌면 이전 세트는 버리고 다음 시작 때 새로 뽑는다 */
            onOpicSurveySaved();
          }}
        />
      ) : null}

      {/* 단계 이동 — 튜토리얼 학습과 같은 한 줄 반반, 화면 아래에 붙어 있다 */}
      <div className="course-stepbar">
        <button className="btn stepbar-btn course-btn-prev" type="button" onClick={() => onStep(step - 1)} disabled={step <= 1}>
          ← 이전 단계
        </button>
        {step === 3 ? (
          <button className="btn primary stepbar-btn course-btn-next" type="button" onClick={mode === 'opic' && opicExam ? onNext : onChangeQuestion}>
            {mode === 'opic' && opicExam ? (opicExam.no >= opicExam.total ? '세트 마치기 ✓' : '다음 문항 →') : '다른 질문 →'}
          </button>
        ) : (
          <button
            className="btn primary stepbar-btn course-btn-next"
            type="button"
            onClick={() => {
              if (mode === 'opic' && step === 2) {
                if (!onStartOpicExam()) setSurveyOpen(true);
                return;
              }
              onStep(step + 1);
            }}
            disabled={step >= 3}
          >
            다음 단계 →
          </button>
        )}
      </div>
    </section>
  );
}
