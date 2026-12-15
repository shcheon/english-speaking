import AccountBox from './AccountBox';
import { APP_VERSION } from '../lib/version';
import type { CloudUser } from '../lib/cloud';
import type { ContentState } from '../lib/contentStore';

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
  /** 학습 콘텐츠 상태 — DB 에서 받은 개수와 노래(등록 계정) 열림 여부 */
  content: ContentState;
  onReloadContent: () => void;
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
  content,
  onReloadContent,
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

      <div className="card course-card settings-card voice-card">
        <div className="course-head">
          <span className="type-badge">음성</span>
          <span className="course-scene">아이폰 · 웹 듣기</span>
        </div>
        <h3 className="voice-h">🔊 더 자연스러운 영어 음성 듣기 (아이폰)</h3>
        <ol className="voice-steps">
          <li>
            아이폰 <b>설정</b> → <b>손쉬운 사용</b>
          </li>
          <li>
            <b>읽기 및 말하기</b> (예전 iOS 는 <b>말하기 콘텐츠</b>) → <b>음성</b> → <b>영어</b>
          </li>
          <li>
            <b>Ava</b> (프리미엄·향상됨) 또는 <b>Samantha</b> (향상됨) 옆 구름 아이콘을 눌러 내려받고 그 목소리를 고르세요
          </li>
          <li>앱으로 돌아오면 🔊 버튼이 그 목소리로 읽어 줍니다 (앱이 고품질 음성을 먼저 고릅니다)</li>
        </ol>
        <p className="share-note">음성이 안 들리면 아이폰 측면의 무음 스위치가 꺼져 있는지 확인해 주세요.</p>
      </div>

      <div className="card course-card settings-card">
        <div className="course-head">
          <span className="type-badge gen">콘텐츠</span>
          <span className="course-scene">DB 에서 내려오는 학습 콘텐츠</span>
        </div>
        <p className="share-note">
          단어 {content.wordCount} · 문장 패턴 {content.patternCount} · 문장 {content.sentenceCount} · 레슨 {content.lessonCount}
          {content.source === 'cache' ? ' (기기에 캐시된 사본)' : ''}
        </p>
        <ul className="settings-list">
          <li>단어·패턴·300문장·튜토리얼은 Supabase 표(es_content_items)에서 내려와요.</li>
          <li>
            노래처럼 저작권이 있는 콘텐츠는{' '}
            <b>{content.privateAllowed ? '지금 이 계정으로 열려 있어요' : '등록된 구글 계정으로 로그인해야 열려요'}</b>
            . 등록은 Supabase SQL Editor 의 content_schema.sql 안 es_allowed_users 명단에 이메일을 넣으면 돼요.
          </li>
          <li>처음 한 번: content_schema.sql → seed_content_1.sql → seed_content_2.sql → seed_content_3.sql → seed_content_private.sql 순서로 실행.</li>
        </ul>
        {content.note ? <p className="share-err">{content.note}</p> : null}
        <button type="button" className="content-gate-btn is-primary" onClick={onReloadContent}>
          콘텐츠 다시 불러오기
        </button>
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
