import { SITUATIONS } from '../data/situations';
import { typeLabel } from '../lib/generator';
import { isDone, isStar } from '../lib/storage';
import type { CheckResult, LessonItem, PuzzleWord, SituationCategory } from '../lib/types';
import AnswerPane from './AnswerPane';
import JumpPanel from './JumpPanel';
import ModelPane from './ModelPane';

interface LessonTabProps {
  cat: SituationCategory;
  item: LessonItem;
  qIdx: number;
  qMasked: boolean;
  mode: 'answer' | 'model';
  step: number;
  revealed: boolean;
  jumpOpen: boolean;
  genType: string;
  combo: number;
  puzzleWords: PuzzleWord[];
  puzzlePicked: number[];
  answer: string;
  feedback: string;
  check: CheckResult | null;
  onSelectCat: (id: string) => void;
  onRandom: () => void;
  onGenerate: () => void;
  onSetGenType: (type: string) => void;
  onToggleJump: () => void;
  onJump: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleMask: () => void;
  onSpeak: (text: string, rate: number) => void;
  onPick: (idx: number) => void;
  onUnpick: (pos: number) => void;
  onResetPuzzle: () => void;
  onSetMode: (mode: 'answer' | 'model') => void;
  onSetStep: (step: number) => void;
  onToggleReveal: () => void;
  onAnswerChange: (value: string) => void;
  onCheck: () => void;
  onApplyFix: (corrected: string) => void;
  onStar: () => void;
  onDone: () => void;
}

const GEN_TYPES = [
  { id: 'all', label: '🎲 전체', purple: true },
  { id: 'req', label: '🙋 실전 요청', purple: false },
  { id: 'past', label: '🕰 과거 경험', purple: false },
  { id: 'future', label: '📅 미래·계획', purple: false },
  { id: 'feel', label: '💭 느낌·감정', purple: false },
];

/** 기습 질문 탭 — 질문 듣기 → 내 답변 & 교정 또는 모범 답변 훈련 */
export default function LessonTab(props: LessonTabProps) {
  const { cat, item, qIdx, qMasked, mode, step, revealed, jumpOpen, genType, combo, answer, feedback, check } = props;
  const isGen = !!item.gen;
  const doneInCat = cat.items.filter((it) => isDone(it.id)).length;
  const catPct = Math.round((doneInCat / cat.items.length) * 100);
  const starred = isStar(item.id);
  const done = isDone(item.id);

  return (
    <section id="tab-lesson">
      <div className="strip" style={{ marginBottom: 9 }}>
        {SITUATIONS.map((c) => (
          <button key={c.id} className={'chip' + (c.id === cat.id ? ' active' : '')} onClick={() => props.onSelectCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="gen-row">
        <button className="btn" onClick={props.onRandom}>
          🎲 랜덤
        </button>
        <button className="btn purple" onClick={props.onGenerate}>
          ✨ 새 문제 생성
        </button>
      </div>

      <div className="type-row">
        {GEN_TYPES.map((g) => (
          <button
            key={g.id}
            className={'chip mini' + (g.purple ? ' purple' : '') + (genType === g.id ? ' active' : '')}
            onClick={() => props.onSetGenType(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          <button className="btn" style={{ padding: '6px 10px', fontSize: 12 }} onClick={props.onPrev}>
            ‹ 이전
          </button>
          <button className="counter-btn" onClick={props.onToggleJump}>
            {isGen ? '✨ 새 문제 · ' + typeLabel(item.type).replace(/^\S+\s/, '') : qIdx + 1 + ' / ' + cat.items.length}
          </button>
          <button className="btn" style={{ padding: '6px 10px', fontSize: 12 }} onClick={props.onNext}>
            다음 ›
          </button>
        </div>

        <div className="cat-prog" style={{ margin: '0 0 10px' }}>
          <div style={{ width: catPct + '%' }} />
        </div>

        <JumpPanel open={jumpOpen} items={cat.items} onGenerated={isGen} qIdx={qIdx} onJump={props.onJump} />

        <div className="q-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
            <span className={'type-badge' + (isGen ? ' gen' : '')}>
              {typeLabel(item.type) + (isGen ? ' · 생성' : '')}
            </span>
            <button className="btn" style={{ padding: '4px 9px', fontSize: 11.5 }} onClick={props.onToggleMask}>
              {qMasked ? '👀 보기' : '🙈 가리기'}
            </button>
          </div>
          <p className={'q-en' + (qMasked ? ' masked' : '')}>{item.qEn}</p>
          <p className={'q-ko' + (qMasked ? ' masked' : '')}>{item.qKo}</p>
          <div style={{ display: 'flex', gap: 7 }}>
            <button className="btn" style={{ padding: '7px 10px', fontSize: 12 }} onClick={() => props.onSpeak(item.qEn, 0.8)}>
              🐢 0.8x
            </button>
            <button
              className="btn purple"
              style={{ flex: 1, padding: '7px 11px', fontSize: 12.5 }}
              onClick={() => props.onSpeak(item.qEn, 1)}
            >
              🔊 질문 듣기
            </button>
          </div>
        </div>

        <div className="mode-switch">
          <button className={'mode-btn' + (mode === 'answer' ? ' active' : '')} onClick={() => props.onSetMode('answer')}>
            ✍️ 내 답변 &amp; 교정
          </button>
          <button className={'mode-btn' + (mode === 'model' ? ' active' : '')} onClick={() => props.onSetMode('model')}>
            💡 모범 답변 훈련
          </button>
        </div>

        {mode === 'answer' && (
          <AnswerPane
            answer={answer}
            feedback={feedback}
            check={check}
            onChange={props.onAnswerChange}
            onCheck={props.onCheck}
            onApplyFix={props.onApplyFix}
          />
        )}

        {mode === 'model' && (
          <ModelPane
            item={item}
            step={step}
            revealed={revealed}
            combo={combo}
            puzzleWords={props.puzzleWords}
            puzzlePicked={props.puzzlePicked}
            onSetStep={props.onSetStep}
            onToggleReveal={props.onToggleReveal}
            onSpeak={props.onSpeak}
            onPick={props.onPick}
            onUnpick={props.onUnpick}
            onResetPuzzle={props.onResetPuzzle}
          />
        )}

        <div className="action-row">
          <button className={'star-btn' + (starred ? ' active' : '')} onClick={props.onStar}>
            {starred ? '★' : '☆'}
          </button>
          <button className={done ? 'btn soft' : 'btn success'} onClick={props.onDone}>
            {done ? '마스터 완료됨 ✓' : isGen ? '이 문제 마스터 ✓' : '이 상황 마스터 ✓'}
          </button>
        </div>
      </div>
    </section>
  );
}
