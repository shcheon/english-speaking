import { SITUATIONS } from '../data/situations';
import type { ExamFeedback, LessonItem, SituationCategory } from '../lib/types';

interface ExamTabProps {
  cat: SituationCategory;
  item: LessonItem;
  /** 지금 상황에서 몇 번째 질문인지 (1부터) */
  index: number;
  answer: string;
  submitted: boolean;
  feedback: ExamFeedback | null;
  onSelectCat: (catId: string) => void;
  /** 같은 상황에서 다른 질문 받기 */
  onAnother: () => void;
  onSpeak: (text: string, rate: number) => void;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  /** 다시 쓰기 — 결과를 접고 입력칸으로 돌아간다 */
  onRetry: () => void;
  onNext: () => void;
}

/**
 * 실전 모드 — 상황을 고르면 질문이 하나 나오고, 답변을 적어 제출하면
 * ① 잘한 점 ② 아쉬운 점 ③ 보완점 세 묶음과 모범 답변을 보여 준다.
 * 집중을 위해 모범 답변 훈련·단어 퍼즐 같은 학습 도구는 이 화면에 두지 않는다.
 */
export default function ExamTab({
  cat,
  item,
  index,
  answer,
  submitted,
  feedback,
  onSelectCat,
  onAnother,
  onSpeak,
  onAnswerChange,
  onSubmit,
  onRetry,
  onNext,
}: ExamTabProps) {
  return (
    <section id="tab-exam">
      <div className="strip" style={{ marginBottom: 9 }}>
        {SITUATIONS.map((c) => (
          <button key={c.id} className={'chip' + (c.id === cat.id ? ' active' : '')} onClick={() => onSelectCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="card exam-card">
        <div className="exam-top">
          <span className="type-badge">실전 · {cat.label}</span>
          <button className="btn" style={{ padding: '5px 10px', fontSize: 11.5 }} onClick={onAnother}>
            다른 질문
          </button>
        </div>

        <p className="exam-q">{item.qEn}</p>
        <div className="exam-listen">
          <button className="btn purple" style={{ flex: 1 }} onClick={() => onSpeak(item.qEn, 1)}>
            🔊 질문 듣기
          </button>
          <button className="btn" style={{ padding: '8px 12px' }} onClick={() => onSpeak(item.qEn, 0.8)}>
            🐢 0.8x
          </button>
        </div>

        <textarea
          className="answer-box exam-answer"
          value={answer}
          onChange={(e) => onAnswerChange(e.target.value)}
          placeholder="듣고 바로 영어로 답해 보세요. 제출하면 세 가지로 나눠 채점해 드려요."
          aria-label="실전 답변"
        />

        <button className="btn primary full" onClick={onSubmit} disabled={submitted}>
          {submitted ? '제출 완료 ✓' : '답변 제출'}
        </button>

        {submitted && feedback ? (
          <div className="exam-result">
            <div className="exam-model">
              <div className="exam-model-head">
                <strong>모범 답변과 비교</strong>
                <button className="btn soft" style={{ padding: '5px 9px', fontSize: 11.5 }} onClick={() => onSpeak(item.en, 1)}>
                  🔊
                </button>
              </div>
              <p className="exam-model-en">{item.en}</p>
              <p className="exam-model-ko">{item.ko}</p>
            </div>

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

            <a
              className="btn soft full"
              style={{ marginTop: 8 }}
              href="prompt:영어스피킹 실전 모드에서 방금 제출한 답변을 더 자연스럽게 다듬어 줘"
            >
              ✨ 피클 정밀 첨삭
            </a>
          </div>
        ) : (
          <p className="exam-hint">
            질문 {index}/{cat.items.length} · 제출한 답변과 피드백은 사이드 메뉴(☰) → 실전 기록에 쌓여요.
          </p>
        )}
      </div>
    </section>
  );
}
