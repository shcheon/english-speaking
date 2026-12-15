import { useState } from 'react';
import type { ExamRecord } from '../lib/types';

interface ExamLogTabProps {
  records: ExamRecord[];
  onSpeak: (text: string, rate: number) => void;
  onRemove: (id: string) => void;
  onStartExam: () => void;
}

function whenLabel(at: number): string {
  try {
    return new Date(at).toLocaleString('ko-KR', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

/** 실전 기록 — 제출한 답변과 ① 잘한 점 ② 아쉬운 점 ③ 보완점을 다시 꺼내 본다. */
export default function ExamLogTab({ records, onSpeak, onRemove, onStartExam }: ExamLogTabProps) {
  const [askRemove, setAskRemove] = useState<string | null>(null);

  return (
    <section id="tab-examlog">
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <strong style={{ fontSize: 14 }}>실전 기록 {records.length}건</strong>
          <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
            최근 40건까지 이 기기에 저장돼요. 항목을 펼치면 그때의 피드백이 그대로 나와요.
          </p>
        </div>
        <button className="btn soft" style={{ flexShrink: 0 }} onClick={onStartExam}>
          실전 시작
        </button>
      </div>

      {records.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: 'var(--ink-muted)', fontSize: 14 }}>
          아직 제출한 답변이 없어요. 실전 모드에서 상황을 고르고 답해 보세요.
        </div>
      ) : null}

      {records.map((record) => (
        <article className="exam-log" key={record.id}>
          <div className="exam-log-head">
            {record.modeLabel ? <span className="type-badge is-mode">{record.modeLabel}</span> : null}
            <span className="type-badge">{record.catLabel}</span>
            <span className="exam-log-when">{whenLabel(record.at)}</span>
            <span className="exam-log-score">
              {record.feedback.wordCount}단어 · 오류 {record.feedback.errorCount}
            </span>
          </div>

          <p className="exam-log-q">{record.qEn}</p>
          <p className="exam-log-a">
            <b>내 답변</b> {record.answer}
          </p>

          <details className="log-detail">
            <summary>피드백 다시 보기</summary>

            <section className="fb-group good" aria-label="잘한 점">
              <h4>
                <span className="fb-num">①</span> 잘한 점
              </h4>
              <ul>
                {record.feedback.good.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            <section className="fb-group weak" aria-label="아쉬운 점">
              <h4>
                <span className="fb-num">②</span> 아쉬운 점
              </h4>
              <ul>
                {(record.feedback.weak.length ? record.feedback.weak : ['눈에 띄는 아쉬운 점은 없어요.']).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
            <section className="fb-group fix" aria-label="보완점">
              <h4>
                <span className="fb-num">③</span> 보완점
              </h4>
              <ul>
                {record.feedback.fix.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            {record.modelEn ? (
              <div className="exam-model">
                <div className="exam-model-head">
                  <strong>모범 답변</strong>
                  <button className="btn soft" style={{ padding: '5px 9px', fontSize: 11.5 }} onClick={() => onSpeak(record.modelEn, 1)}>
                    🔊
                  </button>
                </div>
                <p className="exam-model-en">{record.modelEn}</p>
                <p className="exam-model-ko">{record.modelKo}</p>
              </div>
            ) : null}

            {askRemove === record.id ? (
              <div className="exam-actions">
                <button className="btn" onClick={() => setAskRemove(null)}>
                  취소
                </button>
                <button
                  className="btn"
                  style={{ color: 'var(--red)' }}
                  onClick={() => {
                    onRemove(record.id);
                    setAskRemove(null);
                  }}
                >
                  기록 지우기
                </button>
              </div>
            ) : (
              <button className="btn" style={{ marginTop: 8, padding: '5px 10px', fontSize: 11.5 }} onClick={() => setAskRemove(record.id)}>
                이 기록 지우기
              </button>
            )}
          </details>
        </article>
      ))}
    </section>
  );
}
