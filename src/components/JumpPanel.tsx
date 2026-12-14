import type { Sentence } from '../lib/types';
import { isDone, isStar } from '../lib/storage';

interface JumpPanelProps {
  open: boolean;
  items: Sentence[];
  /** 생성 문제를 보고 있을 때는 '지금' 표시를 하지 않는다 */
  onGenerated: boolean;
  qIdx: number;
  onJump: (idx: number) => void;
}

/** 50개 번호 점프 그리드 — 마스터·별표·현재 위치를 한눈에 본다. */
export default function JumpPanel({ open, items, onGenerated, qIdx, onJump }: JumpPanelProps) {
  if (!open) return null;
  const doneCount = items.filter((it) => isDone(it.id)).length;
  return (
    <div className="jump-panel">
      <div className="jump-head">
        <span>번호로 이동</span>
        <span>
          {doneCount}/{items.length} 마스터
        </span>
      </div>
      <div className="jump-grid">
        {items.map((it, idx) => {
          const cls = ['jump-cell'];
          if (isDone(it.id)) cls.push('done');
          else if (isStar(it.id)) cls.push('star');
          if (!onGenerated && idx === qIdx) cls.push('now');
          return (
            <button key={it.id} className={cls.join(' ')} onClick={() => onJump(idx)}>
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
