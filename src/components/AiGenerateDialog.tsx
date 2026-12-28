import { useEffect, useState } from 'react';
import { generateScripts, MAX_GENERATE_COUNT, type ExistingScript, type GeneratedLine, type GeneratedQuiz } from '../lib/aiScript';
import { hasAiKey, providerLabel, readAiSettings } from '../lib/aiReview';
import { IconClose } from './Icons';

interface AiGenerateDialogProps {
  /** 유형 이름 — 생활영어 · OPIC 시험 · 노래 … */
  modeLabel: string;
  song: boolean;
  opic: boolean;
  /** 고를 수 있는 카테고리 — 기본 카테고리 + 내가 만든 카테고리 */
  categories: { id: string; label: string }[];
  /** 처음 선택돼 있을 카테고리 — 지금 보고 있는 카테고리 */
  defaultCatId?: string;
  /** 그 카테고리에 이미 있는 스크립트 전부 (중복 방지용) */
  scriptsForCategory: (catId: string) => ExistingScript[];
  onClose: () => void;
  /** 생성 완료 — 그 카테고리에 내 다이얼로그로 추가하는 흐름으로 넘긴다 */
  onGenerated: (drafts: { title: string; lyrics: string; catId: string; lines: GeneratedLine[]; quiz: GeneratedQuiz[] }[]) => void;
  /** AI 키가 없을 때 설정으로 보낸다 */
  onOpenSettings: () => void;
}

/**
 * AI 자동생성 (v3.6.7) — 카테고리 화면 + 메뉴에서 연다.
 * 카테고리 선택 버튼을 누르고 생성하기를 누르면, 그 카테고리에 이미 있는
 * 스크립트와 겹치지 않는 새 스크립트를 만들어 그 카테고리에 추가한다.
 */
export default function AiGenerateDialog({
  modeLabel,
  song,
  opic,
  categories,
  defaultCatId,
  scriptsForCategory,
  onClose,
  onGenerated,
  onOpenSettings,
}: AiGenerateDialogProps) {
  const firstCat =
    defaultCatId && categories.some((c) => c.id === defaultCatId) ? defaultCatId : categories[0]?.id || '';
  const [catId, setCatId] = useState(firstCat);
  const [busy, setBusy] = useState(false);
  /** 만들 다이얼로그 개수 (1~5) */
  const [count, setCount] = useState(1);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const keyReady = hasAiKey();
  const provider = providerLabel(readAiSettings().provider);
  const existingCount = catId ? scriptsForCategory(catId).length : 0;

  useEffect(() => {
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const generate = async () => {
    const category = categories.find((c) => c.id === catId);
    if (!category || busy) return;
    setBusy(true);
    setError(null);
    try {
      const generated = await generateScripts(
        {
          modeLabel,
          categoryLabel: category.label,
          song,
          opic,
          existing: scriptsForCategory(catId),
        },
        count,
        (done, total) => setProgress(total > 1 ? `${done + 1}/${total}개째 생성 중이에요…` : ''),
      );
      onGenerated(
        generated.map((item) => ({
          title: item.title,
          lyrics: item.script,
          catId,
          lines: item.lines,
          quiz: item.quiz,
        })),
      );
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : 'AI 생성에 실패했어요. 잠시 뒤에 다시 눌러 주세요.');
      setBusy(false);
    }
  };

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="aiGenTitle">
        <div className="invite-head">
          <h3 id="aiGenTitle">✨ AI 자동생성</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <p className="song-sub">
          카테고리를 고르고 생성하기를 누르면, 그 카테고리에 이미 있는 스크립트와 겹치지 않는 새{' '}
          {song ? '노래' : '다이얼로그'}를 대사·한글 번역·해설·연습문제까지 만들어 그 카테고리에 추가해요.
        </p>

        <span className="song-label">카테고리 선택</span>
        <div className="ai-gen-cats" role="group" aria-label="카테고리 선택">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={'ai-gen-cat' + (catId === c.id ? ' is-on' : '')}
              aria-pressed={catId === c.id}
              disabled={busy}
              onClick={() => {
                setCatId(c.id);
                setError(null);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        <span className="song-label">만들 개수</span>
        <div className="ai-gen-cats" role="group" aria-label="만들 개수">
          {Array.from({ length: MAX_GENERATE_COUNT }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={'ai-gen-cat' + (count === n ? ' is-on' : '')}
              aria-pressed={count === n}
              disabled={busy}
              onClick={() => setCount(n)}
            >
              {n}개
            </button>
          ))}
        </div>

        <p className="song-count" role="status" aria-live="polite">
          {busy
            ? progress || '생성 중이에요 — 기존 스크립트와 겹치지 않게 만들고 있어요…'
            : existingCount
              ? `이 카테고리의 기존 스크립트 ${existingCount}개와 겹치지 않게 생성해요.`
              : '이 카테고리에는 아직 스크립트가 없어요.'}
        </p>
        {error ? (
          <p className="song-error" role="status">
            {error}
          </p>
        ) : null}

        {!keyReady ? (
          <p className="song-hint">
            아직 {provider} API 키가 없어요. ⚙️ 설정 → AI 연결에서 키를 먼저 넣어 주세요.
          </p>
        ) : null}

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose} disabled={busy}>
            취소
          </button>
          {keyReady ? (
            <button className="btn primary" type="button" onClick={() => void generate()} disabled={busy || !catId}>
              {busy ? '생성 중…' : '✨ 생성하기'}
            </button>
          ) : (
            <button
              className="btn primary"
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
            >
              ⚙️ 설정에서 AI 연결
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
