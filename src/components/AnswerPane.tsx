import type { CheckResult } from '../lib/types';

interface AnswerPaneProps {
  answer: string;
  /** 피클이 남겨 둔 교정 노트 (eng_feedback_*) */
  feedback: string;
  check: CheckResult | null;
  onChange: (value: string) => void;
  onCheck: () => void;
  onApplyFix: (corrected: string) => void;
}

const LEVEL_CLASS = { error: 'error', warn: 'warn', ok: 'ok', tip: 'tip' } as const;

/** 내 답변을 적고 즉시 검토를 받는 화면 */
export default function AnswerPane({ answer, feedback, check, onChange, onCheck, onApplyFix }: AnswerPaneProps) {
  const showFix =
    !!check &&
    !!check.grammar.corrected &&
    check.grammar.corrected.trim() !== '' &&
    check.grammar.corrected.trim() !== answer.trim();

  return (
    <div>
      <textarea
        className="answer-box"
        value={answer}
        onChange={(e) => onChange(e.target.value)}
        placeholder="영어로 바로 답해 보세요! (키보드 🎙️ 받아쓰기 가능)"
        aria-label="내 답변"
      />
      <div className="answer-actions">
        <button className="btn soft" onClick={onCheck}>
          🔍 즉시 문법·문장 검토
        </button>
        <a
          className="btn primary"
          href="prompt:영어스피킹 미니앱에서 내가 적은 기습 질문 답변 어색한 부분 교정해 줘"
        >
          ✨ 피클 정밀 첨삭
        </a>
      </div>

      {check && (
        <div className="check-box">
          <div className="check-head">
            <strong>🔍 검토 결과</strong>
            <span>
              {check.review.wordCount}단어 · 오류 {check.grammar.errorCount} · 주의 {check.grammar.warnCount}
            </span>
          </div>
          {check.grammar.issues.concat(check.review.items).map((issue, i) => (
            <div key={i} className={'check-item ' + LEVEL_CLASS[issue.level]}>
              <span className="check-badge">{issue.badge || '안내'}</span>
              <div>
                <div className="check-title">{issue.title}</div>
                <div className="check-detail">{issue.detail}</div>
              </div>
            </div>
          ))}
          {showFix && (
            <div className="check-fix">
              <div className="check-fix-label">이렇게 고쳐 보세요</div>
              <div className="check-fix-text">{check.grammar.corrected}</div>
              <button
                className="btn soft"
                style={{ marginTop: 7, padding: '6px 10px', fontSize: 12 }}
                onClick={() => onApplyFix(check.grammar.corrected)}
              >
                이 문장으로 바꾸기
              </button>
            </div>
          )}
        </div>
      )}

      <div className={'feedback-box' + (feedback ? '' : ' hidden')}>
        {feedback && (
          <>
            <strong>✨ 피클 교정 노트</strong>
            <br />
            {feedback.split('\n').map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
