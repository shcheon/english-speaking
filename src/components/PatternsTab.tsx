import { useMemo, useState } from 'react';
import { PATTERN_FILTERS, type PatternTag } from '../data/patterns';
import { patternQuestions, totalPatternQuestions } from '../lib/quiz';
import { useQuiz } from '../lib/useQuiz';
import QuizCard from './QuizCard';

interface PatternsTabProps {
  onSpeak: (text: string, rate: number) => void;
}

/**
 * 문장 패턴 — 뜻→패턴 · 패턴→뜻 · 예문 빈칸 세 유형을 섞어 내는 4지선다.
 * 맞힌 문제는 다시 출제하지 않고, 모두 맞히면 완료 상태와 초기화를 보여 준다.
 */
export default function PatternsTab({ onSpeak }: PatternsTabProps) {
  const [filter, setFilter] = useState<'all' | PatternTag>('all');

  const pool = useMemo(() => patternQuestions(filter), [filter]);
  const engine = useQuiz(pool, filter);
  const pct = Math.round((engine.solvedCount / Math.max(engine.total, 1)) * 100);
  const allDone = engine.total > 0 && engine.solvedCount === engine.total;

  return (
    <section id="tab-patterns">
      <div className="strip" style={{ marginBottom: 9 }}>
        {PATTERN_FILTERS.map((f) => (
          <button
            key={f.id}
            className={'chip' + (filter === f.id ? ' active' : '')}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="card quiz-status">
        <div className="prog-head">
          <span>맞힌 문장 패턴 문제</span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>
            {engine.solvedCount}/{engine.total} ({pct}%)
          </span>
        </div>
        <div className="prog-track">
          <div className="prog-fill" style={{ width: pct + '%' }} />
        </div>
        <p className="quiz-status-note">
          이번 판 정답 {engine.right} · 오답 {engine.wrong} · 한 번 맞힌 문제는 다시 나오지 않아요.
        </p>
      </div>

      {engine.q ? (
        <QuizCard
          q={engine.q}
          picked={engine.picked}
          onPick={engine.pick}
          onNext={engine.next}
          onSpeak={onSpeak}
          nextLabel={engine.left > 1 ? '다음 문제 →' : '이번 판 마무리 →'}
        />
      ) : (
        <div className="card quiz-done">
          {allDone ? (
            <>
              <p className="quiz-done-title">🎉 모든 문장 패턴 문제를 마스터했어요</p>
              <p className="quiz-done-sub">
                {totalPatternQuestions()}개 문제를 모두 맞혔어요. 처음부터 다시 풀려면 ⚙️ 설정 → 학습 기록에서 초기화하세요.
              </p>
            </>
          ) : (
            <>
              <p className="quiz-done-title">이번 판 끝 — 정답 {engine.right} · 오답 {engine.wrong}</p>
              <p className="quiz-done-sub">틀린 문제는 다음 판에 다시 나와요.</p>
              <button className="btn primary full" type="button" onClick={engine.restart}>
                계속 풀기 →
              </button>
            </>
          )}
        </div>
      )}

    </section>
  );
}
