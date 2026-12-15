import AccountBox from './AccountBox';
import { APP_VERSION } from '../lib/version';
import type { CloudUser } from '../lib/cloud';

interface SettingsTabProps {
  /** 구글 로그인한 사람 (없으면 null) */
  user: CloudUser | null;
  /** 내 기록 공유(share_enabled) 켜짐 여부 */
  shareOn: boolean;
  cloudNote: string | null;
  cloudLoading: boolean;
  onLogin: () => void;
  onLogout: () => void;
  onToggleShare: () => void;
}

/**
 * 설정 — 사이드 메뉴 ⚙️ 설정으로 들어온다.
 * ① 계정: 구글 로그인 / 로그아웃 · 지금 로그인한 계정
 * ② 내 기록 공유: 로그인한 사람만 켜고 끌 수 있다 (공유를 켜야 다른 사람이 내 요약을 본다)
 * ③ 앱 정보: 버전 한 줄
 */
export default function SettingsTab({
  user,
  shareOn,
  cloudNote,
  cloudLoading,
  onLogin,
  onLogout,
  onToggleShare,
}: SettingsTabProps) {
  return (
    <section id="tab-settings">
      <div className="card course-card settings-card">
        <div className="course-head">
          <span className="type-badge gen">계정</span>
          <span className="course-scene">구글 로그인 · 계정별 학습 진도</span>
        </div>
        <div className="settings-acct">
          <AccountBox
            user={user}
            shareOn={shareOn}
            cloudNote={cloudNote}
            busy={cloudLoading}
            onLogin={onLogin}
            onLogout={onLogout}
          />
        </div>
      </div>

      <div className="card course-card share-card">
        <div className="share-row">
          <span className="share-title">내 기록 공유</span>
          <button
            className={'share-switch' + (shareOn && user ? ' is-on' : '')}
            type="button"
            role="switch"
            aria-checked={Boolean(user) && shareOn}
            aria-label="내 기록 공유"
            disabled={!user}
            onClick={onToggleShare}
          >
            <span className="share-knob" aria-hidden="true" />
          </button>
        </div>
        <p className="share-note">
          {!user
            ? '구글 로그인 후 켜고 끌 수 있어요.'
            : cloudLoading
              ? '설정을 저장하는 중…'
              : shareOn
                ? '켜짐 · 다른 사람이 내 학습 요약을 볼 수 있어요.'
                : '꺼짐 · 내 기록은 나만 볼 수 있어요.'}
        </p>
        {cloudNote ? <p className="share-err">{cloudNote}</p> : null}
      </div>

      <div className="card course-card settings-card">
        <div className="course-head">
          <span className="type-badge">앱 정보</span>
          <span className="course-scene">{APP_VERSION}</span>
        </div>
        <p className="share-note">
          로그인하지 않아도 학습 기록은 이 기기에 저장돼요. 로그인하면 계정에도 저장되어 다른 기기에서 이어서 볼 수 있어요.
        </p>
      </div>
    </section>
  );
}
