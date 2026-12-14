import type { QuizQuestion } from '../lib/quiz';

interface QuizCardProps {
  q: QuizQuestion;
  picked: number | null;
  onPick: (index: number) => void;
  onNext: () => void;
  onSpeak: (text: string, rate: number) => void;
  nextLabel: string;
  /** 복습 카드에 붙는 '마지막 학습일: …' — 없으면 감춘다 */
  meta?: string;
}

/** 단어·문장 패턴·복습이 함께 쓰는 4지선다 카드 — 고르면 바로 정답과 해설이 열린다. */
export default function QuizCard({ q, picked, onPick, onNext, onSpeak, nextLabel, meta }: QuizCardProps) {
  const answered = picked !== null;
  const correct = answered && picked === q.answer;

  return (
    <div className="card quiz-card" data-qid={q.qid} data-kind={q.kind}>
      <div className="course-head">
        <span className={'type-badge' + (q.kind === 'pattern' ? ' gen' : '')}>
          {q.kind === 'word' ? '단어' : '문장 패턴'} · {q.label}
        </span>
        <span className="course-scene">보기 4개 중 하나를 고르세요</span>
      </div>

      <p className="quiz-prompt">{q.prompt}</p>
      <div className="quiz-sub-row">
        <span className="quiz-sub">{q.sub}</span>
        {meta ? <span className="quiz-meta">{meta}</span> : null}
        <button
          className="bubble-play"
          type="button"
          aria-label="발음 듣기"
          onClick={() => onSpeak(q.speak, 1)}
        >
          🔊
        </button>
      </div>

      <div className="quiz-options">
        {q.options.map((opt, i) => {
          let cls = 'quiz-opt';
          if (answered && i === q.answer) cls += ' is-answer';
          else if (answered && i === picked) cls += ' is-wrong';
          return (
            <button
              key={opt + i}
              type="button"
              className={cls}
              disabled={answered}
              aria-pressed={answered && i === picked}
              onClick={() => onPick(i)}
            >
              <span className="quiz-opt-num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="quiz-opt-txt">{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={correct ? 'quiz-feedback is-right' : 'quiz-feedback is-wrong'} role="status">
          <b className="quiz-verdict">{correct ? '✓ 정답이에요' : '✗ 아쉬워요 — 정답은 ' + q.answerText}</b>
          <p className="quiz-ex-en">
            {q.exEn}
            <button
              className="bubble-play"
              type="button"
              aria-label="예문 발음 듣기"
              onClick={() => onSpeak(q.exEn, 1)}
            >
              🔊
            </button>
          </p>
          <p className="quiz-ex-ko">{q.exKo}</p>
          <p className="quiz-note">{q.note}</p>
        </div>
      )}

      {answered && (
        <button className="btn primary full quiz-next" type="button" onClick={onNext}>
          {nextLabel}
        </button>
      )}
    </div>
  );
}
