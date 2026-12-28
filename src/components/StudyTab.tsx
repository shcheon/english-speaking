import PatternsTab from './PatternsTab';
import WordsTab from './WordsTab';

export type StudyKind = 'word' | 'pattern';

interface StudyTabProps {
  onSpeak: (text: string, rate: number) => void;
  /** 지금 보여 주는 쪽 — 복습 화면의 '풀러 가기'에서 넘어올 때도 이 값으로 맞춘다 */
  kind: StudyKind;
  onKind: (kind: StudyKind) => void;
}

/**
 * 단어 및 문장 학습 — 단어와 문장 패턴 메뉴를 하나로 합친 화면 (v3.6.23).
 * 위 탭으로 단어 / 문장 패턴을 오가며, 각 퀴즈의 필터·진행율은 그대로다.
 */
export default function StudyTab({ onSpeak, kind, onKind }: StudyTabProps) {

  return (
    <section id="tab-study">
      <div className="seg-row" role="tablist" aria-label="단어 및 문장 학습">
        <button
          className={'seg-btn' + (kind === 'word' ? ' is-on' : '')}
          role="tab"
          aria-selected={kind === 'word'}
          onClick={() => onKind('word')}
        >
          단어
        </button>
        <button
          className={'seg-btn' + (kind === 'pattern' ? ' is-on' : '')}
          role="tab"
          aria-selected={kind === 'pattern'}
          onClick={() => onKind('pattern')}
        >
          문장 패턴
        </button>
      </div>

      {kind === 'word' ? <WordsTab onSpeak={onSpeak} /> : <PatternsTab onSpeak={onSpeak} />}
    </section>
  );
}
