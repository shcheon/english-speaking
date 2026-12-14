import type { LessonItem, PuzzleWord } from '../lib/types';
import Puzzle from './Puzzle';

interface ModelPaneProps {
  item: LessonItem;
  /** 1. 듣기 · 2. 맞추기 🎮 · 3. 표현 팁 */
  step: number;
  revealed: boolean;
  combo: number;
  puzzleWords: PuzzleWord[];
  puzzlePicked: number[];
  onSetStep: (step: number) => void;
  onToggleReveal: () => void;
  onSpeak: (text: string, rate: number) => void;
  onPick: (idx: number) => void;
  onUnpick: (pos: number) => void;
  onResetPuzzle: () => void;
}

/** 모범 답변 훈련 — 듣기 → 단어 블록 퍼즐 → 표현 팁 3단계 */
export default function ModelPane({
  item,
  step,
  revealed,
  combo,
  puzzleWords,
  puzzlePicked,
  onSetStep,
  onToggleReveal,
  onSpeak,
  onPick,
  onUnpick,
  onResetPuzzle,
}: ModelPaneProps) {
  const enText = step === 2 ? (revealed ? item.en : '단어 블록을 순서대로 눌러 보세요!') : item.en;
  const masked = step === 1 && !revealed;
  const enStyle = step === 2 && !revealed ? { fontSize: 14 } : { fontSize: 17 };

  return (
    <div>
      <div className="step-bar">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            className={'step-pill' + (step === n ? ' active' : '')}
            onClick={() => onSetStep(n)}
          >
            {n === 1 ? '1. 듣기' : n === 2 ? '2. 맞추기 🎮' : '3. 표현 팁'}
          </button>
        ))}
      </div>

      <div className="drill-box">
        <p className={'en-text' + (masked ? ' masked' : '')} style={enStyle}>
          {enText}
        </p>
        <p className={'ko-text' + (step === 1 && !revealed ? ' masked' : '')}>{item.ko}</p>

        {step === 2 && (
          <div>
            <Puzzle
              words={puzzleWords}
              picked={puzzlePicked}
              combo={combo}
              onPick={onPick}
              onUnpick={onUnpick}
              onReset={onResetPuzzle}
            />
          </div>
        )}

        {step === 3 && (
          <>
            <div className="vocab-box">
              <strong>핵심 표현</strong> · {item.vocab}
            </div>
            <p className="tip-text">{'💡 ' + item.tip}</p>
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: 7 }}>
        <button className="btn soft" style={{ padding: '8px 10px' }} onClick={() => onSpeak(item.en, 0.8)}>
          🐢 0.8x
        </button>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => onSpeak(item.en, 1)}>
          🔊 듣기
        </button>
        {step !== 3 && (
          <button className="btn" onClick={onToggleReveal}>
            {step === 1
              ? revealed
                ? '🙈 가리기'
                : '👀 자막 보기'
              : revealed
                ? '🧩 가리기'
                : '👀 정답'}
          </button>
        )}
      </div>
    </div>
  );
}
