import { useEffect, useState, type ReactNode } from 'react';
import TranslateHelper from './TranslateHelper';
import AiReviewBox from './AiReviewBox';
import { API_KEY_URL } from '../lib/aiReview';
import type { AiReview } from '../lib/types';

/** AI 검토 버튼을 누른 뒤의 상태 — 화면은 이것만 보고 그린다 (v3.4.0) */
export type AiStatus = 'idle' | 'loading' | 'done' | 'nokey' | 'error';

export interface AiState {
  status: AiStatus;
  review?: AiReview | null;
  /** 실패했을 때 사람이 읽을 한 줄 */
  message?: string | null;
}

interface PracticeStageProps {
  /** 질문 — 영어/한국어 */
  question: { qEn: string; qKo: string };
  answer: string;
  submitted: boolean;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  onSpeak: (text: string, rate: number) => void;
  /** 제출 뒤 저장 안내 한 줄 */
  savedNote?: string;
  /** 제출한 뒤 버튼에 보여 줄 완료 문구 — 없으면 '제출 완료 ✓' (v3.5.4 — 튜토리얼은 '✓ 학습 완료') */
  doneLabel?: string;
  /** 튜토리얼 실전을 마치면 🎉 학습 완료! 축하 배너를 잠깐 보여 준다 (v3.5.4) */
  celebrate?: boolean;
  /** '🔄 질문 바꾸기' — 지금 카테고리의 다른 질문으로 (v3.3.0) */
  onChangeQuestion?: () => void;
  /** 남은 질문 수 — 버튼 옆 작은 글씨 (없으면 안 보인다) */
  questionCount?: number;
  /** ✨ AI에게 검토 받기 — 실제 제미나이 호출 (v3.4.0) */
  ai: AiState;
  onAiReview: () => void;
  /** 키가 없을 때 '⚙️ 설정으로 이동' */
  onOpenSettings: () => void;
  /** '질문·답변 프롬프트 복사'가 복사할 글 */
  promptText: string;
  /** 답변 아래 작은 안내 */
  hint?: ReactNode;
  /** 상단 얇은 선형 진행바 (%) — 없으면 그리지 않는다 (v3.6.0 스픽 스타일) */
  progress?: number;
  /** 제출 뒤 아래에 붙는 것 (실전 모드의 다시 쓰기 / 다음 질문) */
  children?: ReactNode;
}

/**
 * 실전 단계 — 튜토리얼 학습의 실전과 실전 모드가 **같은 컴포넌트**를 쓴다.
 * 위 한 줄: [🔄 질문 바꾸기] → [🔊] → 그 아래 바로 영어 질문 → 답변 → 제출 →
 * 🌐 한→영 도우미는 답변·제출 단추 아래. 저장 대상만 부모가 정한다(튜토리얼 답변 / 실전 기록).
 *
 * v2.10.0 — 배지와 🔄 다른 문제·‘한’ 버튼을 없애고 영어 질문을 누르면 한글 해석이 펼쳐진다.
 * v3.3.0 — 복습장 별표 버튼을 없애고 **질문 바꾸기** 버튼을 넣었다 — 질문만 새로 바뀐다.
 * v3.4.0 — 제출하면 **저장 확인과 `✨ AI에게 검토 받기` 버튼만** 나온다. 잘한 점 · 못한 점 ·
 * 보완점은 그 버튼으로 **실제 AI 검토를 받았을 때만** 아래에 붙는다(규칙 기반 3단 상자는 없앴다).
 * 키가 없으면 ⚙️ 설정 안내와 프롬프트 복사 버튼을 보여 준다.
 */
export default function PracticeStage({
  question,
  answer,
  submitted,
  onAnswerChange,
  onSubmit,
  onSpeak,
  savedNote,
  doneLabel,
  celebrate,
  onChangeQuestion,
  questionCount,
  ai,
  onAiReview,
  onOpenSettings,
  promptText,
  hint,
  progress,
  children,
}: PracticeStageProps) {
  const [showQKo, setShowQKo] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  /* v3.5.4 — 튜토리얼 실전 답변을 제출하면 🎉 학습 완료! 축하 배너를 2.8초 동안 띄운다.
     celebrate 가 false → true 로 바뀌는 순간(제출 직후) 한 번만 나타난다. */
  const [showCheer, setShowCheer] = useState(false);
  useEffect(() => {
    if (!celebrate) return;
    setShowCheer(true);
    const timer = window.setTimeout(() => setShowCheer(false), 2800);
    return () => window.clearTimeout(timer);
  }, [celebrate]);

  /** 복사가 막힌 브라우저(아이폰 사파리 밖 등)에서는 프롬프트를 그대로 보여 준다 */
  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setShowPrompt(false);
    } catch {
      setShowPrompt(true);
    }
  };

  const loading = ai.status === 'loading';

  return (
    <div className="card course-card is-exam practice-stage">
      {typeof progress === 'number' ? (
        <div className="speak-bar" aria-hidden="true">
          <span style={{ width: Math.max(4, Math.min(100, Math.round(progress))) + '%' }} />
        </div>
      ) : null}
      <div className="course-head exam-bar exam-bar-tools">
        {onChangeQuestion ? (
          <button
            className="q-change"
            type="button"
            aria-label="질문 바꾸기"
            title="질문 바꾸기"
            onClick={onChangeQuestion}
          >
            🔄 질문 바꾸기
            {questionCount && questionCount > 0 ? <i className="q-change-n">{questionCount}</i> : null}
          </button>
        ) : (
          <span />
        )}
        <div className="exam-q-tools">
          <button
            className="q-ico q-play"
            type="button"
            aria-label="질문 듣기"
            title="질문 듣기"
            onClick={() => onSpeak(question.qEn, 1)}
          >
            🔊
          </button>
        </div>
      </div>

      <div className="exam-q-block">
        <p
          className={'exam-q is-tap' + (showQKo ? ' is-open' : '')}
          role="button"
          tabIndex={0}
          aria-expanded={showQKo}
          aria-label={question.qEn + ' — 한글 해석 ' + (showQKo ? '접기' : '보기')}
          title={showQKo ? '한글 해석 접기' : '한글 해석 보기'}
          onClick={() => setShowQKo((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setShowQKo((v) => !v);
            }
          }}
        >
          {question.qEn}
        </p>
        {showQKo ? <p className="course-ko exam-q-ko">{question.qKo}</p> : null}
      </div>

      <textarea
        className="answer-box exam-answer"
        value={answer}
        onChange={(e) => onAnswerChange(e.target.value)}
        placeholder="배운 표현을 활용해서 답변을 해보세요"
        aria-label="실전 답변"
      />

      <button className="btn primary full" type="button" onClick={onSubmit} disabled={submitted}>
        {submitted ? doneLabel ?? '제출 완료 ✓' : '답변 제출하고 기록에 남기기'}
      </button>

      <TranslateHelper
        onSpeak={onSpeak}
        onInsert={(en) => onAnswerChange(answer.trim() ? answer.replace(/\s+$/, '') + ' ' + en : en)}
      />

      {submitted ? (
        <div className="exam-result">
          <div className="exam-result-meta">
            {savedNote ?? '✓ 기록에 저장했어요 — 질문 · 내 답변 · 카테고리 · 날짜를 함께 남겼어요.'}
          </div>

          <button className="btn soft full ai-review-btn" type="button" onClick={onAiReview} disabled={loading}>
            {loading ? '✨ AI가 답변을 보고 있어요…' : ai.status === 'done' ? '✨ AI에게 다시 검토 받기' : '✨ AI에게 검토 받기'}
          </button>

          {ai.status === 'nokey' ? (
            <div className="ai-nokey">
              <p className="ai-nokey-note">⚙️ 설정에서 무료 Gemini API 키를 넣으면 여기 바로 AI 검토 결과가 나와요.</p>
              <div className="ai-nokey-acts">
                <button className="btn primary" type="button" onClick={onOpenSettings}>
                  ⚙️ 설정으로 이동
                </button>
                <button className="btn" type="button" onClick={copyPrompt}>
                  {copied ? '복사했어요 ✓' : '질문·답변 프롬프트 복사'}
                </button>
              </div>
              <p className="ai-nokey-note">
                키는 <a href={API_KEY_URL} target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> 에서 카드 등록 없이 무료로
                받을 수 있어요.
              </p>
            </div>
          ) : null}

          {ai.status === 'error' ? (
            <div className="ai-error" role="status">
              <p>{ai.message || 'AI 검토에 실패했어요. 잠시 뒤에 다시 눌러 주세요.'}</p>
              <div className="ai-nokey-acts">
                <button className="btn" type="button" onClick={onAiReview}>
                  다시 시도
                </button>
                <button className="btn" type="button" onClick={onOpenSettings}>
                  ⚙️ 설정으로 이동
                </button>
              </div>
            </div>
          ) : null}

          {showPrompt ? (
            <div className="ai-prompt">
              <p className="ai-nokey-note">아래 글을 복사해 다른 AI 에 붙여 넣어도 같은 검토를 받을 수 있어요.</p>
              <textarea className="ai-prompt-box" readOnly value={promptText} aria-label="AI 검토 프롬프트" />
            </div>
          ) : null}

          {ai.status === 'done' && ai.review ? <AiReviewBox review={ai.review} onSpeak={(t) => onSpeak(t, 1)} /> : null}
        </div>
      ) : hint ? (
        <p className="exam-hint">{hint}</p>
      ) : null}

      {children}

      {showCheer ? (
        <div className="done-cheer" role="status" aria-live="polite">
          <div className="done-cheer-confetti" aria-hidden="true">
            {CHEER_CONFETTI.map((p, i) => (
              <i
                key={i}
                style={{ left: p.x + '%', background: p.c, animationDelay: p.d + 's' }}
              />
            ))}
          </div>
          <div className="done-cheer-card">
            <span className="done-cheer-emoji" aria-hidden="true">
              🎉
            </span>
            <b className="done-cheer-title">학습 완료!</b>
            <span className="done-cheer-sub">이 레슨을 모두 마쳤어요</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** v3.5.4 — 🎉 학습 완료! 축하 배너의 색종이 조각 12개 (왼쪽 위치 % · 색 · 시작 지연) */
const CHEER_CONFETTI = [
  { x: 6, d: 0.0, c: '#3182F6' },
  { x: 14, d: 0.18, c: '#F59E0B' },
  { x: 23, d: 0.05, c: '#00B386' },
  { x: 32, d: 0.26, c: '#7C3AED' },
  { x: 41, d: 0.12, c: '#E11D48' },
  { x: 50, d: 0.02, c: '#3182F6' },
  { x: 58, d: 0.22, c: '#F59E0B' },
  { x: 67, d: 0.09, c: '#00B386' },
  { x: 76, d: 0.3, c: '#7C3AED' },
  { x: 84, d: 0.14, c: '#E11D48' },
  { x: 92, d: 0.06, c: '#3182F6' },
  { x: 28, d: 0.34, c: '#FBBF24' },
];
