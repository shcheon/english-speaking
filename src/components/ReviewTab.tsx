import { useMemo, useState } from 'react';
import { solvedQuestions } from '../lib/quiz';
import { useQuiz } from '../lib/useQuiz';
import QuizCard from './QuizCard';

interface ReviewTabProps {
  onSpeak: (text: string, rate: number) => void;
  onGoWords: () => void;
  onGoPatterns: () => void;
}

const KINDS = [
  { id: 'all', label: '전체' },
  { id: 'word', label: '단어' },
  { id: 'pattern', label: '문장 패턴' },
] as const;

/**
 * 복습 — 이미 맞힌 단어·문장 패턴 문제를 마지막 학습일이 오래된 순서로 다시 낸다.
 * (단기기억을 장기기억으로 넘기는 간격 반복)
 */
export default function ReviewTab({ onSpeak, onGoWords, onGoPatterns }: ReviewTabProps) {
  const [kind, setKind] = useState<'all' | 'word' | 'pattern'>('all');
  const [version, setVersion] = useState(0);

  const allSolved = useMemo(() => solvedQuestions(), [version]);
  const pool = useMemo(() => allSolved.filter((q) => kind === 'all' || q.kind === kind), [allSolved, kind]);
  const engine = useQuiz(pool, 'review:' + kind + ':' + version, 'review');

  return (
    <section id="tab-review">
      {allSolved.length === 0 ? (
        <div className="card quiz-done">
          <p className="quiz-done-title">아직 맞춘 단어·문장 패턴 문제가 없어요</p>
          <p className="quiz-done-sub">
            단어와 문장 패턴에서 문제를 먼저 맞혀 두면, 여기서 오래된 순서로 다시 복습할 수 있어요.
          </p>
          <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
            <button className="btn primary full" type="button" onClick={onGoWords}>
              단어 풀러 가기 →
            </button>
            <button className="btn soft full" type="button" onClick={onGoPatterns}>
              문장 패턴 풀러 가기 →
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="strip" style={{ marginBottom: 9 }}>
            {KINDS.map((k) => (
              <button
                key={k.id}
                className={'chip' + (kind === k.id ? ' active' : '')}
                onClick={() => {
                  setKind(k.id);
                  setVersion((v) => v + 1);
                }}
              >
                {k.label}
              </button>
            ))}
          </div>

          <p className="review-note">
            마지막 학습일이 오래된 문제부터 내요 · 이번 판 정답 {engine.right} · 오답 {engine.wrong}
          </p>

          {engine.q ? (
            <QuizCard
              q={engine.q}
              picked={engine.picked}
              onPick={engine.pick}
              onNext={() => engine.next()}
              onSpeak={onSpeak}
              nextLabel={engine.left > 1 ? '다음 문제 →' : '복습 마무리 →'}
              meta={engine.meta}
            />
          ) : (
            <div className="card quiz-done">
              <p className="quiz-done-title">이번 복습 끝 — 정답 {engine.right} · 오답 {engine.wrong}</p>
              <p className="quiz-done-sub">
                다시 맞힌 문제는 마지막 학습일이 오늘로 바뀌어 다음 복습에서 뒤쪽 순번이 돼요.
              </p>
              <button className="btn primary full" type="button" onClick={() => setVersion((v) => v + 1)}>
                복습 더 하기 →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
