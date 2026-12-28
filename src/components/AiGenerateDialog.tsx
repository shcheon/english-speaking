import { useEffect, useState } from 'react';
import { generateScripts, MAX_GENERATE_COUNT, type ExistingScript, type GeneratedLine, type GeneratedQuiz } from '../lib/aiScript';
import { hasAiKey, providerLabel, readAiSettings } from '../lib/aiReview';
import { loadOpicSurvey, surveyGroups } from '../lib/opicSurvey';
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
  /** 만들 다이얼로그 개수 (1~5) — OPIc에서는 만들 세트 수 */
  const [count, setCount] = useState(1);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState<string | null>(null);
  const keyReady = hasAiKey();
  /* OPIc은 배경 설문·난이도를 프롬프트에 넣는다 (v3.6.39) */
  const survey = opic ? loadOpicSurvey() : null;
  const surveyText = survey
    ? surveyGroups(survey).map((g) => `${g.label}: ${g.values.join(', ')}`).join('\n')
    : undefined;
  const difficulty = survey ? Number((survey.difficulty || [])[0] || 4) : undefined;
  const provider = providerLabel(readAiSettings().provider);
  const hasExisting = catId ? scriptsForCategory(catId).length > 0 : false;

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
          /* OPIc은 카테고리를 고르지 않고 세트 수만 지정한다 (v3.6.37) */
          categoryLabel: opic ? 'OPIc 시험 세트' : category.label,
          song,
          opic,
          opicSurvey: surveyText,
          opicDifficulty: difficulty,
          existing: scriptsForCategory(catId),
        },
        /* OPIc 시험 세트는 한 번에 1세트만 만든다 (v3.6.39) */
        opic ? 1 : count,
        (done, total) =>
          setProgress(total > 1 ? `${done + 1}/${total}${opic ? '세트' : '개'}째 생성 중이에요…` : ''),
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
          {opic
            ? '배경 설문과 난이도에 맞춰 실제 시험 순서대로 질문·답변 세트 1개를 만들어 추가해요. 연습문제는 5개예요.'
            : `카테고리를 고르고 생성하기를 누르면, 그 카테고리에 이미 있는 스크립트와 겹치지 않는 새 ${song ? '노래' : '다이얼로그'}를 대사·한글 번역·해설·연습문제까지 만들어 그 카테고리에 추가해요.`}
        </p>

        {/* OPIc은 카테고리 선택 없이 세트 수만 지정한다 (v3.6.37) */}
        {opic ? null : (
          <>
            <label className="song-label" htmlFor="aiGenCat">
              카테고리 선택
            </label>
            <select
              id="aiGenCat"
              className="song-input song-select"
              value={catId}
              disabled={busy}
              onChange={(event) => {
                setCatId(event.target.value);
                setError(null);
              }}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </>
        )}

        {/* OPIc은 1세트만 만들어 개수 선택을 보여 주지 않는다 (v3.6.39) */}
        {opic ? null : (
          <>
            <label className="song-label" htmlFor="aiGenCount">
              만들 개수
            </label>
        <select
          id="aiGenCount"
          className="song-input song-select"
          value={count}
          disabled={busy}
          onChange={(event) => setCount(Number(event.target.value))}
        >
          {Array.from({ length: MAX_GENERATE_COUNT }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}개
            </option>
          ))}
        </select>
          </>
        )}

        <p className="song-count" role="status" aria-live="polite">
          {busy
            ? progress || '생성 중이에요 — 기존 스크립트와 겹치지 않게 만들고 있어요…'
            : hasExisting
              ? opic
                ? survey
                  ? '배경 설문·난이도를 반영하고, 기존 세트와 겹치지 않게 생성해요.'
                  : '배경 설문이 없어 일반 주제로 생성해요. 설문을 먼저 하면 맞춤 세트가 돼요.'
                : '이 카테고리의 기존 스크립트와 겹치지 않게 생성해요.'
              : opic
                ? survey
                  ? '배경 설문·난이도를 반영해 생성해요.'
                  : '배경 설문이 없어 일반 주제로 생성해요. 설문을 먼저 하면 맞춤 세트가 돼요.'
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
