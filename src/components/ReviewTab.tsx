import { useMemo } from 'react';
import { SITUATIONS } from '../data/situations';
import { ALL_ITEMS, typeLabel } from '../lib/generator';
import { isDone, isStar, loadGenSaved } from '../lib/storage';
import type { LessonItem } from '../lib/types';

interface ReviewTabProps {
  filter: string;
  reviewCat: string;
  reviewLimit: number;
  onFilter: (filter: string) => void;
  onReviewCat: (catId: string) => void;
  onMore: () => void;
  onSpeak: (text: string, rate: number) => void;
  onJumpTo: (id: string) => void;
}

const FILTERS = [
  { id: 'all', label: '전체' },
  { id: 'star', label: '별표 ★' },
  { id: 'todo', label: '복습 필요' },
  { id: 'done', label: '마스터 ✓' },
];

/** 표현·복습장 — 300문장 + 별표한 생성 문제를 골라 다시 연습한다. */
export default function ReviewTab({ filter, reviewCat, reviewLimit, onFilter, onReviewCat, onMore, onSpeak, onJumpTo }: ReviewTabProps) {
  const list = useMemo(() => {
    const all: LessonItem[] = ALL_ITEMS.slice();
    loadGenSaved().forEach((g) => {
      if (!all.some((x) => x.id === g.id)) all.push(g);
    });
    return all.filter((it) => {
      if (reviewCat !== 'all' && it.catId !== reviewCat) return false;
      if (filter === 'star') return isStar(it.id);
      if (filter === 'todo') return !isDone(it.id);
      if (filter === 'done') return isDone(it.id);
      return true;
    });
  }, [filter, reviewCat, reviewLimit]);

  const shown = list.slice(0, reviewLimit);

  return (
    <section id="tab-review">
      <div className="strip" style={{ marginBottom: 9 }}>
        {FILTERS.map((f) => (
          <button key={f.id} className={'chip' + (filter === f.id ? ' active' : '')} onClick={() => onFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="review-tools">
        <select value={reviewCat} onChange={(e) => onReviewCat(e.target.value)} aria-label="상황 선택">
          <option value="all">상황 전체</option>
          {SITUATIONS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <button
          className="btn"
          style={{ display: list.length > shown.length ? 'inline-flex' : 'none' }}
          onClick={onMore}
        >
          더 보기 ({shown.length}/{list.length})
        </button>
      </div>

      {list.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: 'var(--ink-muted)', fontSize: 14 }}>
          해당하는 표현이 아직 없어요.
        </div>
      )}

      {shown.map((it) => (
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
            <span>· {it.vocab}</span>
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
    </section>
  );
}
