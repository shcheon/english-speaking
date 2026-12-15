interface ContentNoticeProps {
  /** 왜 못 불러왔는지 — contentStore 가 만든 한 줄 */
  note: string | null;
  onRetry: () => void;
  onOpenSettings: () => void;
}

/**
 * 학습 콘텐츠를 아직 받지 못했을 때 보여 주는 화면 (v3.0.0).
 * v3.0.0 부터 단어·패턴·튜토리얼은 DB 에 있으므로, Supabase SQL 을 실행하기 전이거나
 * 네트워크가 막히면 앱이 빈 화면 대신 이 안내를 띄운다.
 */
export default function ContentNotice({ note, onRetry, onOpenSettings }: ContentNoticeProps) {
  return (
    <div className="app">
      <div className="content-gate card" role="status" aria-live="polite">
        <span className="content-gate-ico" aria-hidden="true">
          📚
        </span>
        <h2 className="content-gate-h">학습 콘텐츠를 불러오지 못했어요</h2>
        <p className="content-gate-p">{note || '잠시 뒤 다시 시도해 주세요.'}</p>
        <p className="content-gate-hint">
          처음 한 번만 Supabase SQL Editor 에서 <b>content_schema.sql</b> → <b>seed_content_1.sql</b> →{' '}
          <b>seed_content_2.sql</b> → <b>seed_content_3.sql</b> → <b>seed_content_private.sql</b>(노래) 순서로 실행하면
          단어·패턴·튜토리얼이 채워져요. 자세한 순서는 ⚙️ 설정 → 콘텐츠 안내에 있어요.
        </p>
        <div className="content-gate-actions">
          <button type="button" className="content-gate-btn is-primary" onClick={onRetry}>
            다시 불러오기
          </button>
          <button type="button" className="content-gate-btn" onClick={onOpenSettings}>
            ⚙️ 설정 열기
          </button>
        </div>
      </div>
    </div>
  );
}
