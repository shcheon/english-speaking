import { useEffect, useMemo, useState } from 'react';
import { createCustomSong, MAX_SONG_LINES, parseSongLyrics } from '../lib/customSongs';
import type { CustomSong } from '../lib/storage';
import { IconClose } from './Icons';

interface AddSongDialogProps {
  onClose: () => void;
  /** 다이얼로그 · 해석을 다 만들었을 때 — 곡의 개념 화면으로 바로 보낸다 */
  onCreated: (song: CustomSong) => void;
}

/**
 * 내 노래 추가 (v3.1.0) — 제목과 가사를 받아 줄마다 한글 해석 · 학습 포인트를 붙인다.
 * 입력한 가사는 이 사람의 저장 공간에만 남는다(코드·번들·기본 시드에 싣지 않는다).
 */
export default function AddSongDialog({ onClose, onCreated }: AddSongDialogProps) {
  const [title, setTitle] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const draft = useMemo(() => parseSongLyrics(lyrics), [lyrics]);

  useEffect(() => {
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !busy) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [busy, onClose]);

  const submit = async () => {
    if (busy) return;
    if (!draft.length) {
      setError('가사에 영어 줄이 없어요. 노래 가사를 한 줄씩 붙여넣어 주세요.');
      return;
    }
    setBusy(true);
    setError(null);
    setDone(0);
    setTotal(draft.length);
    try {
      const song = await createCustomSong({
        title,
        lyrics,
        onProgress: (i, n) => {
          setDone(i);
          setTotal(n);
        },
      });
      onCreated(song);
    } catch (thrown) {
      setError(thrown instanceof Error ? thrown.message : '내 노래를 만들지 못했어요.');
      setBusy(false);
    }
  };

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={() => (busy ? undefined : onClose())} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="songAddTitle">
        <div className="invite-head">
          <h3 id="songAddTitle">🎤 내 노래 추가</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose} disabled={busy}>
            <IconClose />
          </button>
        </div>
        <p className="song-sub">
          제목과 가사를 붙여넣으면 줄마다 한글 해석과 학습 포인트를 붙여 다이얼로그를 만들어 드려요.
        </p>

        <label className="song-label" htmlFor="songTitle">
          노래 제목
        </label>
        <input
          id="songTitle"
          className="song-input"
          type="text"
          value={title}
          disabled={busy}
          placeholder="예) My Song"
          maxLength={40}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label className="song-label" htmlFor="songLyrics">
          가사
        </label>
        <textarea
          id="songLyrics"
          className="song-lyrics"
          value={lyrics}
          disabled={busy}
          placeholder={'[Verse 1]\nI was wondering if you could stay\nWe could take our time tonight\n\n[Chorus]\nHold on, we are almost home'}
          onChange={(event) => setLyrics(event.target.value)}
        />
        <p className="song-hint">
          [Intro] · [Verse 1] · [Chorus] 처럼 <b>대괄호로 묶은 줄</b>은 구간 머리말이 되고, 빈 줄은 자동으로 정리돼요.
          가사는 내 계정에만 저장되고 앱에는 싣지 않아요.
        </p>

        <p className="song-count" role="status" aria-live="polite">
          {busy
            ? `해석 붙이는 중... (${done} / ${total})`
            : draft.length
              ? `영어 ${draft.length}줄 · 최대 ${MAX_SONG_LINES}줄`
              : '가사를 붙여넣으면 줄 수가 여기에 보여요.'}
        </p>
        {error ? <p className="song-error" role="status">{error}</p> : null}

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose} disabled={busy}>
            취소
          </button>
          <button className="btn primary" type="button" onClick={() => void submit()} disabled={busy || !draft.length}>
            ✨ 다이얼로그 · 해석 만들기
          </button>
        </div>
      </div>
    </div>
  );
}
