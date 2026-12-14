import { useMemo, useState } from 'react';
import { SITUATIONS } from '../data/situations';
import { ALL_ITEMS, typeLabel } from '../lib/items';
import { solvedQuestions } from '../lib/quiz';
import { isDone, isStar } from '../lib/storage';
import { useQuiz } from '../lib/useQuiz';
import QuizCard from './QuizCard';

interface ReviewTabProps {
  onSpeak: (text: string, rate: number) => void;
  onJumpTo: (id: string) => void;
  onGoWords: () => void;
  onGoPatterns: () => void;
}

const KINDS = [
  { id: 'all', label: '전체' },
  { id: 'word', label: '단어' },
  { id: 'pattern', label: '문장 패턴' },
] as const;

const STAR_FILTERS = [
  { id: 'star', label: '별표 ★' },
  { id: 'all', label: '전체' },
  { id: 'done', label: '마스터 ✓' },
];

/**
 * 복습 — 이미 맞힌 단어·문장 패턴 문제를 마지막 학습일이 오래된 순서로 다시 낸다.
 * (단기기억을 장기기억으로 넘기는 간격 반복) 별표 문장 연습도 같은 화면에서 연다.
 */
export default function ReviewTab({ onSpeak, onJumpTo, onGoWords, onGoPatterns }: ReviewTabProps) {
  const [segment, setSegment] = useState<'quiz' | 'star'>('quiz');
  const [kind, setKind] = useState<'all' | 'word' | 'pattern'>('all');
  const [version, setVersion] = useState(0);

  const [starFilter, setStarFilter] = useState('star');
  const [starCat, setStarCat] = useState('all');
  const [limit, setLimit] = useState(40);

  const allSolved = useMemo(() => solvedQuestions(), [version]);
  const pool = useMemo(() => allSolved.filter((q) => kind === 'all' || q.kind === kind), [allSolved, kind]);
  const engine = useQuiz(pool, 'review:' + kind + ':' + version, 'review');

  const starred = useMemo(() => {
    const list = ALL_ITEMS.filter((it) => {
      if (starCat !== 'all' && it.catId !== starCat) return false;
      if (starFilter === 'star') return isStar(it.id);
      if (starFilter === 'done') return isDone(it.id);
      return true;
    });
    return list;
  }, [starFilter, starCat, version]);

  const goNext = () => {
    engine.next();
  };

  return (
    <section id="tab-review">
      <div className="seg-row" role="tablist" aria-label="복습 방식">
        <button
          className={'seg-btn' + (segment === 'quiz' ? ' is-on' : '')}
          role="tab"
          aria-selected={segment === 'quiz'}
          onClick={() => setSegment('quiz')}
        >
          표현 복습
        </button>
        <button
          className={'seg-btn' + (segment === 'star' ? ' is-on' : '')}
          role="tab"
          aria-selected={segment === 'star'}
          onClick={() => setSegment('star')}
        >
          별표 문장
        </button>
      </div>

      {segment === 'quiz' ? (
        <>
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
                  onNext={goNext}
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
        </>
      ) : (
        <>
          <div className="strip" style={{ marginBottom: 9 }}>
            {STAR_FILTERS.map((f) => (
              <button
                key={f.id}
                className={'chip' + (starFilter === f.id ? ' active' : '')}
                onClick={() => {
                  setStarFilter(f.id);
                  setLimit(40);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="review-tools">
            <select
              value={starCat}
              onChange={(e) => {
                setStarCat(e.target.value);
                setLimit(40);
              }}
              aria-label="상황 선택"
            >
              <option value="all">상황 전체</option>
              {SITUATIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <button
              className="btn"
              style={{ display: starred.length > limit ? 'inline-flex' : 'none' }}
              onClick={() => setLimit((v) => v + 40)}
            >
              더 보기 ({Math.min(limit, starred.length)}/{starred.length})
            </button>
          </div>

          {starred.length === 0 && (
            <div className="card" style={{ textAlign: 'center', color: 'var(--ink-muted)', fontSize: 14 }}>
              해당하는 표현이 아직 없어요.
            </div>
          )}

          {starred.slice(0, limit).map((it) => (
            <div key={it.id} className="review-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 700, margin: '0 0 3px', lineHeight: 1.4 }}>{it.en}</p>
                  <p style={{ fontSize: 13, color: 'var(--ink-sub)', margin: '0 0 7px' }}>{it.ko}</p>
                </div>
                <button className="btn soft" style={{ padding: '7px 10px', flexShrink: 0 }} onClick={() => onSpeak(it.en, 1)}>
                  🔊
                </button>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6,
                  alignItems: 'center',
                  fontSize: 12,
                  color: 'var(--ink-muted)',
                }}
              >
                <span className="type-badge">{typeLabel(it.type)}</span>
                <span>{it.catLabel}</span>
                <button
                  className="btn"
                  style={{ marginLeft: 'auto', padding: '5px 10px', fontSize: 12 }}
                  onClick={() => onJumpTo(it.id)}
                >
                  연습하기
                </button>
              </div>
            </div>
          ))}
        </>
      )}
    </section>
  );
}
