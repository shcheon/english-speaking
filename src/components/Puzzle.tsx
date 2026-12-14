import type { PuzzleWord } from '../lib/types';

interface PuzzleProps {
  words: PuzzleWord[];
  picked: number[];
  combo: number;
  onPick: (idx: number) => void;
  onUnpick: (pos: number) => void;
  onReset: () => void;
}

/** 단어 블록 퍼즐 — 모범 답변의 단어를 순서대로 눌러 문장을 만든다. */
export default function Puzzle({ words, picked, combo, onPick, onUnpick, onReset }: PuzzleProps) {
  const used = new Set(picked);
  return (
    <div>
      <div className="puzzle-slots">
        {picked.length ? (
          picked.map((idx, pos) => (
            <button key={pos} className="word-chip picked" onClick={() => onUnpick(pos)}>
              {words[idx]?.w}
            </button>
          ))
        ) : (
          <span style={{ fontSize: 12.5, color: 'var(--ink-muted)', alignSelf: 'center' }}>여기에 단어가 차례로 채워져요</span>
        )}
      </div>
      <div className="puzzle-pool">
        {words.map((obj, idx) => (
          <button
            key={obj.i}
            className={'word-chip ' + (used.has(idx) ? 'hidden' : '')}
            onClick={() => onPick(idx)}
          >
            {obj.w}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 800 }}>⚡ {combo} 콤보</span>
        <button className="btn" style={{ padding: '5px 10px', fontSize: 12 }} onClick={onReset}>
          ↺ 다시 섞기
        </button>
      </div>
    </div>
  );
}
