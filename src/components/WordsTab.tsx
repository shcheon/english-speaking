import { useMemo, useState } from 'react';
import { WORD_FILTERS, type WordTag } from '../data/words';
import { totalWordQuestions, wordQuestions } from '../lib/quiz';
import { useQuiz } from '../lib/useQuiz';
import QuizCard from './QuizCard';

interface WordsTabProps {
  onSpeak: (text: string, rate: number) => void;
}

/** 단어 — OPIC 빈출·일상 필수 어휘를 4지선다로 맞히는 화면. 맞힌 문제는 다시 나오지 않는다. */
export default function WordsTab({ onSpeak }: WordsTabProps) {
  const [filter, setFilter] = useState<'all' | WordTag>('all');

  const pool = useMemo(() => wordQuestions(filter), [filter]);
  const engine = useQuiz(pool, filter);
  const allDone = engine.total > 0 && engine.solvedCount === engine.total;

  return (
    <section id="tab-words">
      <div className="strip" style={{ marginBottom: 9 }}>
        {WORD_FILTERS.map((f) => (
          <button
            key={f.id}
            className={'chip' + (filter === f.id ? ' active' : '')}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>


      {engine.q ? (
        <QuizCard
          q={engine.q}
          picked={engine.picked}
          onPick={engine.pick}
          onNext={engine.next}
          onSpeak={onSpeak}
          nextLabel={engine.left > 1 ? '다음 문제 →' : '이번 판 마무리 →'}
          feedbackPopup
        />
      ) : (
        <div className="card quiz-done">
          {allDone ? (
            <>
              <p className="quiz-done-title">🎉 모든 단어 문제를 마스터했어요</p>
              <p className="quiz-done-sub">
                {totalWordQuestions()}개 문제를 모두 맞혔어요. 처음부터 다시 풀려면 📊 기록 맨 아래 학습 기록 초기화에서 초기화하세요.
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
