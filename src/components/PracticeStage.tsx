import { useState, type ReactNode } from 'react';
import TranslateHelper from './TranslateHelper';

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
  /** 제출 뒤 '피클에게 AI 검토받기' 링크 문구 */
  aiPrompt: string;
  /** 답변 아래 작은 안내 */
  hint?: ReactNode;
  /** '🔄 질문 바꾸기' — 지금 카테고리의 다른 질문으로 (v3.3.0) */
  onChangeQuestion?: () => void;
  /** 남은 질문 수 — 버튼 옆 작은 글씨 (없으면 안 보인다) */
  questionCount?: number;
  /** 제출 뒤 아래에 붙는 것 (실전 모드의 3단 피드백) */
  children?: ReactNode;
}

/**
 * 실전 단계 — 튜토리얼 학습의 실전과 실전 모드가 **같은 컴포넌트**를 쓴다.
 * 위 한 줄: [🔄 질문 바꾸기] → [🔊] → 그 아래 바로 영어 질문 → 답변 → 제출 →
 * 🌐 한→영 도우미는 답변·제출 단추 아래. 저장 대상만 부모가 정한다(튜토리얼 답변 / 실전 기록).
 *
 * v2.10.0 — 배지와 🔄 다른 문제·‘한’ 버튼을 없애고 영어 질문을 누르면 한글 해석이 펼쳐진다.
 * v3.3.0 — 복습장 별표 버튼을 없애고 **질문 바꾸기** 버튼을 넣었다 — 질문만 새로 바뀐다.
 */
export default function PracticeStage({
  question,
  answer,
  submitted,
  onAnswerChange,
  onSubmit,
  onSpeak,
  savedNote,
  aiPrompt,
  hint,
  onChangeQuestion,
  questionCount,
  children,
}: PracticeStageProps) {
  const [showQKo, setShowQKo] = useState(false);

  return (
    <div className="card course-card is-exam practice-stage">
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
        {submitted ? '제출 완료 ✓' : '답변 제출하고 기록에 남기기'}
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
          <a className="btn soft full" style={{ marginTop: 8 }} href={'prompt:' + aiPrompt}>
            ✨ 피클에게 AI 검토받기
          </a>
        </div>
      ) : hint ? (
        <p className="exam-hint">{hint}</p>
      ) : null}

      {children}
    </div>
  );
}
