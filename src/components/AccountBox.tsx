import type { CloudUser } from '../lib/cloud';

interface AccountBoxProps {
  user: CloudUser | null;
  /** 내 기록 공유(share_enabled) 켜짐 여부 */
  shareOn: boolean;
  /** 계정 서버가 남긴 안내 (표가 없을 때 등) */
  cloudNote: string | null;
  /** 로그인 후 기록을 불러오는 중 */
  busy: boolean;
  onLogin: () => void;
  onLogout: () => void;
}

/**
 * 사이드 서랍 맨 위의 계정 칸.
 * 로그인 전 — 구글 로그인 단추와 무엇이 좋아지는지 한 줄
 * 로그인 후 — 프로필 사진·이름·이메일·로그아웃
 */
export default function AccountBox({ user, shareOn, cloudNote, busy, onLogin, onLogout }: AccountBoxProps) {
  if (!user) {
    return (
      <div className="dr-account">
        <p className="acct-title">구글 로그인</p>
        <p className="acct-note">
          로그인하면 학습 진도가 계정에 저장돼 다른 기기에서도 이어지고, 다른 사람이 공유한 기록도 볼 수 있어요.
        </p>
        <button className="btn primary full acct-login" type="button" onClick={onLogin}>
          <span className="acct-g" aria-hidden="true">
            G
          </span>{' '}
          Google로 로그인
        </button>
        {cloudNote ? <p className="acct-err">{cloudNote}</p> : null}
      </div>
    );
  }

  const initial = (user.name || user.email || '나').slice(0, 1).toUpperCase();
  return (
    <div className="dr-account" data-user-id={user.id}>
      <div className="acct-me">
        <span className="acct-av" aria-hidden="true">
          {user.avatar ? <img src={user.avatar} alt="" referrerPolicy="no-referrer" /> : initial}
        </span>
        <span className="dr-m-txt">
          <span className="dr-m-name acct-name">{user.name}</span>
          <span className="dr-m-mail acct-mail">{user.email || '구글 계정'}</span>
        </span>
        <button className="btn acct-out" type="button" onClick={onLogout}>
          로그아웃
        </button>
      </div>
      <p className="acct-note">
        {busy
          ? '계정 기록을 불러오는 중…'
          : shareOn
            ? '내 기록 공유 켜짐 · 다른 사람이 내 학습 요약을 볼 수 있어요'
            : '내 기록 공유 꺼짐 · 지금은 나만 볼 수 있어요'}
      </p>
      {cloudNote ? <p className="acct-err">{cloudNote}</p> : null}
    </div>
  );
}
