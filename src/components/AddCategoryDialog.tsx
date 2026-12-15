import { useEffect, useState } from 'react';
import { itemNoun } from '../lib/customSongs';
import type { CustomItemMode } from '../lib/types';
import { IconClose } from './Icons';

interface AddCategoryDialogProps {
  mode: CustomItemMode;
  onClose: () => void;
  /** 이름을 넣고 만들기 — 빈 이름은 만들지 않는다 */
  onSubmit: (title: string) => void;
}

/**
 * 카테고리 화면 + → '새 카테고리' (v3.3.0).
 * 이름만 넣으면 그 모드의 카테고리가 하나 생기고, 그 안에 다이얼로그를 넣어 학습한다.
 */
export default function AddCategoryDialog({ mode, onClose, onSubmit }: AddCategoryDialogProps) {
  const [title, setTitle] = useState('');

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
    const clean = title.replace(/\s+/g, ' ').trim();
    if (!clean) return;
    onSubmit(clean);
  };

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="songAddTitle">
        <div className="invite-head">
          <h3 id="songAddTitle">🗂 새 카테고리</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <p className="song-sub">
          {itemNoun(mode)}를 묶어 둘 카테고리 이름을 넣어 주세요. 만든 뒤 그 카테고리에 {itemNoun(mode)}를 추가할 수 있어요.
        </p>

        <label className="song-label" htmlFor="songTitle">
          카테고리 이름
        </label>
        <input
          id="songTitle"
          className="song-input"
          type="text"
          maxLength={40}
          placeholder="예: 면접 영어 · 병원 영어"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault();
              submit();
            }
          }}
        />

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose}>
            취소
          </button>
          <button className="btn primary" type="button" disabled={!title.trim()} onClick={submit}>
            카테고리 만들기
          </button>
        </div>
      </div>
    </div>
  );
}
