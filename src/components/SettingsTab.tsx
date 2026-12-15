import { useState } from 'react';
import AccountBox from './AccountBox';
import { APP_VERSION } from '../lib/version';
import {
  API_KEY_URL,
  fetchModels,
  getApiKey,
  getModel,
  knownModels,
  modelNote,
  clearApiKey,
  setApiKey,
  setModel,
  type GeminiModel,
} from '../lib/aiReview';
import { resetSolved } from '../lib/storage';
import { currentTheme, setTheme, type ThemeId } from '../lib/theme';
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
 * ③ AI 검토 연결: 무료 Gemini API 키 · 모델 (v3.4.0 — 키는 이 기기 localStorage 에만 둔다)
 * ④ 음성 안내 · 콘텐츠 · 앱 정보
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
  /** AI 검토 연결  키는 입력칸에 있다가 저장을 눌러야 localStorage 로 간다 */
  const [apiKey, setApiKeyInput] = useState(() => getApiKey());
  const [model, setModelId] = useState(() => getModel());
  const [keySaved, setKeySaved] = useState(false);
  /** 키로 실제 쓸 수 있는 모델 목록 (v3.4.1 — ListModels) */
  const [models, setModels] = useState<GeminiModel[]>(() => knownModels());
  const [modelBusy, setModelBusy] = useState(false);
  const [modelNoteMsg, setModelNoteMsg] = useState<string | null>(null);
  const [modelErr, setModelErr] = useState<string | null>(null);
  /** 키를 저장하거나 '모델 불러오기'를 누를 때 Google 에서 목록을 받아온다 */
  const loadModels = async (key: string) => {
    const value = key.trim();
    if (!value) {
      setModelErr('⚙️ 먼저 API 키를 넣어 주세요.');
      return;
    }
    setModelBusy(true);
    setModelErr(null);
    setModelNoteMsg(null);
    try {
      const list = await fetchModels(value);
      setModels(knownModels());
      setModelNoteMsg(`이 키로 쓸 수 있는 모델 ${list.length}개를 불러왔어요.`);
      if (list.length && !list.some((m) => m.id === model)) {
        setModelId(list[0].id);
        setModel(list[0].id);
      }
    } catch (thrown) {
      setModelErr(thrown instanceof Error ? thrown.message : '모델 목록을 불러오지 못했어요.');
    } finally {
      setModelBusy(false);
    }
  };
  /** 맞힌 문제 초기화 — 한 번 더 눌러야 지운다 (v3.4.0: 단어/패턴 화면에서 설정으로 옮겼다) */
  const [resetAsk, setResetAsk] = useState<'word' | 'pattern' | null>(null);
  /** 화면 테마 — 고른 값은 localStorage(eng_theme)에 남는다 */
  const [theme, setThemeId] = useState<ThemeId>(() => currentTheme());
  const connected = apiKey.trim().length > 0;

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

      <div className="card course-card settings-card theme-card">
        <div className="course-head">
          <span className="type-badge">화면</span>
          <span className="course-scene">테마 · 밝기</span>
        </div>
        <p className="share-note">앱 전체(머리 · 카드 · 말풍선 · 입력창 · 팝업)에 바로 적용돼요.</p>
        <div className="theme-acts">
          <button
            className={'btn theme-btn' + (theme === 'light' ? ' is-on' : '')}
            type="button"
            aria-pressed={theme === 'light'}
            onClick={() => {
              setTheme('light');
              setThemeId('light');
            }}
          >
            ☀️ 화이트 모드
          </button>
          <button
            className={'btn theme-btn' + (theme === 'dark' ? ' is-on' : '')}
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={() => {
              setTheme('dark');
              setThemeId('dark');
            }}
          >
            🌙 다크 모드
          </button>
        </div>
      </div>

      <div className="card course-card settings-card ai-card">
        <div className="course-head">
          <span className="type-badge">AI 검토</span>
          <span className="course-scene">Google Gemini · 무료</span>
        </div>
        <h3 className="voice-h">🤖 AI 검토 연결 (Google Gemini · 무료)</h3>
        <p className="share-note">
          실전에서 <b>✨ AI에게 검토 받기</b>를 누르면 제미나이가 <b>잘한 점 · 못한 점 · 보완점</b>과 자연스러운 수정
          문장을 써 줘요. 키를 넣지 않으면 검토는 나오지 않고 설정 안내만 나와요.
        </p>

        <label className="ai-key-label" htmlFor="gemKey">
          API 키
        </label>
        <input
          id="gemKey"
          className="ai-key-input"
          type="password"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="AIza... 로 시작하는 Gemini API 키"
          value={apiKey}
          onChange={(e) => {
            setApiKeyInput(e.target.value);
            setKeySaved(false);
          }}
        />
        <div className="ai-key-acts">
          <button
            className="btn primary"
            type="button"
            onClick={() => {
              setApiKey(apiKey);
              setKeySaved(true);
              void loadModels(apiKey);
            }}
          >
            {keySaved ? '저장했어요 ✓' : '저장'}
          </button>
          <button
            className="btn"
            type="button"
            onClick={() => {
              clearApiKey();
              setApiKeyInput('');
              setKeySaved(false);
            }}
          >
            지우기
          </button>
        </div>
        <p className="share-note">
          {connected ? '🟢 연결됨 · AI 검토를 받을 수 있어요.' : '⚪ 아직 키가 없어요 — 아래 링크에서 무료로 발급받으세요.'}
        </p>

        <label className="ai-key-label" htmlFor="gemModel">
          모델
        </label>
        <div className="ai-model-row">
          <select
            id="gemModel"
            className="ai-key-input ai-model-select"
            value={model}
            onChange={(e) => {
              setModelId(e.target.value);
              setModel(e.target.value);
            }}
          >
            {models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label} — {m.note}
              </option>
            ))}
          </select>
          <button
            className="btn"
            type="button"
            disabled={modelBusy}
            onClick={() => {
              setApiKey(apiKey);
              void loadModels(apiKey);
            }}
          >
            {modelBusy ? '불러오는 중…' : '모델 불러오기'}
          </button>
        </div>
        {modelNoteMsg ? (
          <p className="share-note" role="status">
            {modelNoteMsg}
            {modelNote(model) ? ` (${modelNote(model)})` : ''}
          </p>
        ) : null}
        {modelErr ? (
          <p className="share-note" role="alert">
            ⚠️ {modelErr}
          </p>
        ) : null}
        <p className="share-note">
          키 발급: <a href={API_KEY_URL} target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> — 카드 등록 없이 무료
          한도로 써요. 고른 모델을 이 키로 쓸 수 없으면 다른 Gemini 모델로 자동으로 다시 시도하고, '모델 불러오기'를
          누르면 이 키로 실제 쓸 수 있는 모델만 골라 보여 줘요.
        </p>
        <p className="share-note">
          키는 <b>이 기기 브라우저(localStorage)</b> 에만 저장돼요. 계정 · DB 공유 표 · git 에는 올라가지 않으므로, 다른
          기기에서는 그 기기에서 한 번 더 넣어 주세요.
        </p>
      </div>

      <div className="card course-card settings-card">
        <div className="course-head">
          <span className="type-badge">학습 기록</span>
          <span className="course-scene">맞힌 문제 되돌리기</span>
        </div>
        <p className="share-note">
          초기화하면 맞힌 표시가 지워져 그 문제부터 다시 출제돼요. 모은 답변 · 실전 기록 · AI 검토는 지워지지 않아요.
        </p>
        <div className="ai-key-acts">
          <button className="btn" type="button" style={{ color: 'var(--red)' }} onClick={() => setResetAsk('word')}>
            맞힌 단어 초기화
          </button>
          <button className="btn" type="button" style={{ color: 'var(--red)' }} onClick={() => setResetAsk('pattern')}>
            맞힌 패턴 초기화
          </button>
        </div>
        {resetAsk ? (
          <div className="ai-key-acts">
            <button className="btn" type="button" onClick={() => setResetAsk(null)}>
              취소
            </button>
            <button
              className="btn"
              type="button"
              style={{ background: 'var(--red)', borderColor: 'var(--red)', color: '#fff' }}
              onClick={() => {
                resetSolved(resetAsk);
                setResetAsk(null);
              }}
            >
              정말 초기화
            </button>
          </div>
        ) : null}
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
