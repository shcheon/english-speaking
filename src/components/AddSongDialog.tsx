import { useEffect, useMemo, useState } from 'react';
import { MAX_SONG_LINES, parseCustomLines } from '../lib/customSongs';
import type { CustomItemMode } from '../lib/types';
import { IconClose } from './Icons';

interface AddSongDialogProps {
  /** 어느 모드에 넣는 항목인지 — 노래면 가사, 나머지는 화자: 대사 (v3.2.0) */
  mode: CustomItemMode;
  /** 넣을 수 있는 카테고리 — 기본 카테고리 + 내가 만든 카테고리 (v3.3.0) */
  categories?: { id: string; label: string }[];
  /** 처음 선택돼 있을 카테고리 — 지금 보고 있는 카테고리 */
  defaultCatId?: string;
  onClose: () => void;
  /**
   * 추가를 누른 순간 — 팝업은 바로 닫히고, 해석 붙이기는 백그라운드로 이어진다.
   * (진행 상태는 App 위쪽 진행 바가 보여 준다)
   */
  onSubmit: (draft: { title: string; lyrics: string; catId?: string }) => void;
}

/**
 * 내 노래 · 내 다이얼로그 추가 (v3.1.0 · v3.2.0 모든 모드).
 * 제목과 가사/대사를 받아 줄마다 한글 해석 · 학습 포인트를 붙인다.
 * 입력한 글은 이 사람의 저장 공간(과 등록 계정끼리의 공유 표)에만 남는다.
 */
export default function AddSongDialog({ mode, categories, defaultCatId, onClose, onSubmit }: AddSongDialogProps) {
  const [title, setTitle] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [error, setError] = useState<string | null>(null);
  /* v3.3.0 — 어느 카테고리에 넣을지 고른다 (기본값: 지금 보고 있는 카테고리) */
  const catList = categories && categories.length ? categories : [];
  const firstCat = defaultCatId && catList.some((c) => c.id === defaultCatId)
    ? defaultCatId
    : catList.length
      ? catList[0].id
      : '';
  const [catId, setCatId] = useState(firstCat);

  const song = mode === 'song';
  const draft = useMemo(() => parseCustomLines(lyrics, mode), [lyrics, mode]);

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

  const submit = () => {
    if (!draft.length) {
      setError(
        song
          ? '가사에 영어 줄이 없어요. 노래 가사를 한 줄씩 붙여넣어 주세요.'
          : '대사에 영어 줄이 없어요. ‘화자: 대사’ 형식으로 한 줄씩 붙여넣어 주세요.',
      );
      return;
    }
    setError(null);
    onSubmit({ title, lyrics, ...(catId ? { catId } : {}) });
  };

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="songAddTitle">
        <div className="invite-head">
          <h3 id="songAddTitle">{song ? '🎤 내 노래 추가' : '💬 내 다이얼로그 추가'}</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <p className="song-sub">
          {song
            ? '제목과 가사를 붙여넣으면 줄마다 한글 해석과 학습 포인트를 붙여 다이얼로그를 만들어 드려요.'
            : '제목과 대사를 붙여넣으면 줄마다 한글 해석과 학습 포인트를 붙여 카톡처럼 말풍선을 나눠 드려요.'}
        </p>

        {catList.length ? (
          <>
            <label className="song-label" htmlFor="songCat">
              넣을 카테고리
            </label>
            <select
              id="songCat"
              className="song-input song-select"
              value={catId}
              onChange={(event) => setCatId(event.target.value)}
            >
              {catList.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </>
        ) : null}

        <label className="song-label" htmlFor="songTitle">
          {song ? '노래 제목' : '다이얼로그 제목'}
        </label>
        <input
          id="songTitle"
          className="song-input"
          type="text"
          value={title}
          placeholder={song ? '예) My Song' : '예) 호텔 체크인'}
          maxLength={40}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label className="song-label" htmlFor="songLyrics">
          {song ? '가사' : '대사'}
        </label>
        <textarea
          id="songLyrics"
          className="song-lyrics"
          value={lyrics}
          placeholder={
            song
              ? '[Verse 1]\nI was wondering if you could stay\nWe could take our time tonight\n\n[Chorus]\nHold on, we are almost home'
              : '직원: Good evening. How can I help you?\n나: I have a reservation under the name Kim.\n직원: Let me check that for you.'
          }
          onChange={(event) => setLyrics(event.target.value)}
        />
        <p className="song-hint">
          {song ? (
            <>
              [Intro] · [Verse 1] · [Chorus] 처럼 <b>대괄호로 묶은 줄</b>은 구간 머리말이 되고, 빈 줄은 자동으로
              정리돼요. 가사는 내 계정에만 저장되고 앱에는 싣지 않아요.
            </>
          ) : (
            <>
              <b>화자: 대사</b> 처럼 콜론으로 나누면 화자가 그대로 말풍선에 붙어요. 화자를 적지 않은 줄은 앞
              화자의 대사로 이어지고, [Scene 1] 같은 대괄호 줄은 구간 머리말이 돼요.
            </>
          )}
        </p>

        <p className="song-count" role="status" aria-live="polite">
          {draft.length ? `영어 ${draft.length}줄 · 최대 ${MAX_SONG_LINES}줄` : '대사를 붙여넣으면 줄 수가 여기에 보여요.'}
        </p>
        {error ? <p className="song-error" role="status">{error}</p> : null}

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose}>
            취소
          </button>
          <button className="btn primary" type="button" onClick={submit} disabled={!draft.length}>
            ✨ 다이얼로그 · 해석 만들기
          </button>
        </div>
      </div>
    </div>
  );
}
