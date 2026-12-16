import { useState } from 'react';
import AiReviewBox from './AiReviewBox';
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

/**
 * 실전 기록 — 제출한 답변과, 받았으면✨ AI 검토(잘한 점 · 못한 점 · 보완점)를 다시 꺼내 본다.
 * v3.5.5 — 카드마다 풀었던 문제(영어 질문 + 한국어 해석)를 늘 보여 주고,
 *          🗑️ 삭제 단추를 카드 머리에 바로 둬 접힌 영역 안을 열지 않아도 지울 수 있다.
 */
export default function ExamLogTab({ records, onSpeak, onRemove, onStartExam }: ExamLogTabProps) {
  const [askRemove, setAskRemove] = useState<string | null>(null);

  return (
    <section id="tab-examlog">
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <strong style={{ fontSize: 14 }}>실전 기록 {records.length}건</strong>
          <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
            최근 40건까지 이 기기에 저장돼요. 카드마다 풀었던 문제와 내 답변이 보이고, 🗑️ 삭제로 한 건씩 지울 수 있어요.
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
            <div className="exam-log-tags">
              {record.modeLabel ? <span className="type-badge is-mode">{record.modeLabel}</span> : null}
              <span className="type-badge">{record.catLabel}</span>
              <span className="exam-log-when">{whenLabel(record.at)}</span>
              <span className="exam-log-score">
                {record.feedback.wordCount}단어 · 오류 {record.feedback.errorCount}
              </span>
            </div>
            <button
              className="btn exam-log-del"
              type="button"
              aria-label="이 실전 기록 삭제"
              aria-expanded={askRemove === record.id}
              onClick={() => setAskRemove(askRemove === record.id ? null : record.id)}
            >
              🗑️ 삭제
            </button>
          </div>

          {askRemove === record.id ? (
            <div className="exam-del-ask" role="group" aria-label="실전 기록 삭제 확인">
              <span>이 기록을 지울까요?</span>
              <button className="btn" type="button" onClick={() => setAskRemove(null)}>
                취소
              </button>
              <button
                className="btn exam-del-yes"
                type="button"
                onClick={() => {
                  onRemove(record.id);
                  setAskRemove(null);
                }}
              >
                정말 삭제
              </button>
            </div>
          ) : null}

          {/* v3.5.5 — 풀었던 문제는 접지 않고 늘 영어 질문 + 한국어 해석을 함께 보여 준다 */}
          <div className="exam-log-q-block">
            <p className="exam-log-q">{record.qEn}</p>
            {record.qKo ? <p className="exam-log-q-ko">{record.qKo}</p> : null}
          </div>
          <p className="exam-log-a">
            <b>내 답변</b> {record.answer}
          </p>

          <details className="log-detail">
            <summary>AI 검토 다시 보기</summary>

            {record.aiReview ? (
              <AiReviewBox review={record.aiReview} onSpeak={(t) => onSpeak(t, 1)} />
            ) : (
              <p className="share-note" style={{ margin: '0 0 8px' }}>
                이 답변은 AI 검토를 받지 않았어요. 실전 화면에서 <b>✨ AI에게 검토 받기</b>를 누르면 잘한 점 · 못한 점 ·
                보완점이 여기에 남아요.
              </p>
            )}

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
          </details>
        </article>
      ))}
    </section>
  );
}
