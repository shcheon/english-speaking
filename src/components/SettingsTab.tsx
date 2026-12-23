import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { APP_VERSION } from '../lib/version';
import { IconCheck, IconChevron, IconClose, IconEye, IconEyeOff } from './Icons';
import {
  API_KEY_URL,
  clearApiKey,
  fetchModels,
  getApiKey,
  getModel,
  knownModels,
  modelNote,
  setApiKey,
  setModel,
  type GeminiModel,
} from '../lib/aiReview';
import { resetSolved } from '../lib/storage';
import { currentTheme, setTheme, type ThemeId } from '../lib/theme';
import type { CloudUser } from '../lib/cloud';
import type { ContentState } from '../lib/contentStore';
import type { InfoKind } from '../data/info';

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
  /** 서비스 소개 팝업 (앱 소개·학습 방법·기록과 개인정보·변경이력 탭) */
  onOpenInfo?: (kind: InfoKind) => void;
  /** 변경이력 탭으로 서비스 소개 팝업 열기 */
  onOpenChangelog?: () => void;
}

/**
 * 설정 항목을 누르면 열리는 팝업 — 항목이 달라도 제목·닫기·내용 자리만 같게 맞춘다.
 * 리치봉봉(couples_budget v1.19.98) SettingsView 의 SettingsDialog 와 같은 골격.
 */
function SettingsDialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const uid = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeRef.current();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog set-dialog" role="dialog" aria-modal="true" aria-labelledby={`${uid}-title`}>
        <div className="set-dialog-head">
          <h3 id={`${uid}-title`}>{title}</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/** 화면 모드 — 라이트(파스텔 화면) / 다크를 직접 고른다. 고른 값은 localStorage(eng_theme)에 남는다. */
function ThemeRow() {
  const [theme, setThemeId] = useState<ThemeId>(() => currentTheme());
  const [open, setOpen] = useState(false);

  const pick = (next: ThemeId) => {
    setTheme(next);
    setThemeId(next);
    setOpen(false);
  };

  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="화면 모드" onClick={() => setOpen(true)}>
        <span className="set-row-name">화면 모드</span>
        <span className={theme === 'dark' ? 'set-badge is-on' : 'set-badge'}>{theme === 'dark' ? '다크' : '라이트'}</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>

      {open ? (
        <SettingsDialog title="화면 모드" onClose={() => setOpen(false)}>
          <div className="set-modes" role="radiogroup" aria-label="화면 모드">
            <button
              className={theme === 'light' ? 'set-mode is-on' : 'set-mode'}
              type="button"
              role="radio"
              aria-checked={theme === 'light'}
              onClick={() => pick('light')}
            >
              <span className="set-mode-swatch is-light" aria-hidden="true" />
              <span className="set-mode-txt">
                <b>라이트</b>
                <i>파스텔 톤의 밝은 화면</i>
              </span>
              <span className={theme === 'light' ? 'set-mode-check is-on' : 'set-mode-check'} aria-hidden="true">
                {theme === 'light' ? <IconCheck /> : null}
              </span>
            </button>

            <button
              className={theme === 'dark' ? 'set-mode is-on' : 'set-mode'}
              type="button"
              role="radio"
              aria-checked={theme === 'dark'}
              onClick={() => pick('dark')}
            >
              <span className="set-mode-swatch is-dark" aria-hidden="true" />
              <span className="set-mode-txt">
                <b>다크</b>
                <i>어두운 화면</i>
              </span>
              <span className={theme === 'dark' ? 'set-mode-check is-on' : 'set-mode-check'} aria-hidden="true">
                {theme === 'dark' ? <IconCheck /> : null}
              </span>
            </button>
          </div>
          <p className="set-note">고른 화면 모드는 이 기기에 저장돼요.</p>
        </SettingsDialog>
      ) : null}
    </>
  );
}

/** 내 기록 공유 — 로그인한 사람만 켜고 끌 수 있다 */
function ShareRow({
  user,
  shareOn,
  cloudNote,
  cloudLoading,
  onToggleShare,
}: {
  user: CloudUser | null;
  shareOn: boolean;
  cloudNote: string | null;
  cloudLoading: boolean;
  onToggleShare: () => void;
}) {
  const [open, setOpen] = useState(false);
  const on = Boolean(user) && shareOn;
  const state = !user ? '로그인 필요' : on ? '켜짐' : '꺼짐';

  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="내 기록 공유" onClick={() => setOpen(true)}>
        <span className="set-row-name">내 기록 공유</span>
        <span className={on ? 'set-badge is-on' : 'set-badge'}>{state}</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>

      {open ? (
        <SettingsDialog title="내 기록 공유" onClose={() => setOpen(false)}>
          <div className="set-switch-row">
            <span className="set-pref-txt">
              <span className="set-row-name">내 기록 공유</span>
              <i className="set-pref-desc">켜면 다른 사람이 내 학습 요약을 볼 수 있어요</i>
            </span>
            <label className={on ? 'switch is-on' : 'switch'}>
              <input
                type="checkbox"
                role="switch"
                aria-label="내 기록 공유"
                checked={on}
                disabled={!user || cloudLoading}
                onChange={onToggleShare}
              />
              <span className="switch-track" aria-hidden="true">
                <span className="switch-knob" />
              </span>
            </label>
          </div>
          <p className="set-note">
            {!user
              ? '구글 로그인 후 켜고 끌 수 있어요.'
              : cloudLoading
                ? '설정을 저장하는 중…'
                : shareOn
                  ? '켜짐 · 다른 사람이 내 학습 요약을 볼 수 있어요.'
                  : '꺼짐 · 내 기록은 나만 볼 수 있어요.'}
          </p>
          {cloudNote ? (
            <p className="set-note is-warn" role="alert">
              {cloudNote}
            </p>
          ) : null}
        </SettingsDialog>
      ) : null}
    </>
  );
}

/** AI 검토 연결 — Gemini API 키·모델을 이 기기에만 저장한다. 설정 화면에는 줄 하나만 두고 입력은 팝업 안에서. */
function AiRow() {
  const [savedKey, setSavedKey] = useState(() => getApiKey());
  const [key, setKey] = useState('');
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tipOpen, setTipOpen] = useState(false);
  const [keySaved, setKeySaved] = useState(false);
  const [model, setModelId] = useState(() => getModel());
  const [models, setModels] = useState<GeminiModel[]>(() => knownModels());
  const [modelBusy, setModelBusy] = useState(false);
  const [modelNoteMsg, setModelNoteMsg] = useState<string | null>(null);
  const [modelErr, setModelErr] = useState<string | null>(null);
  const connected = savedKey.length > 0;

  const loadModels = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      setModelErr('⚙️ 먼저 API 키를 넣어 주세요.');
      return;
    }
    setModelBusy(true);
    setModelErr(null);
    setModelNoteMsg(null);
    try {
      const list = await fetchModels(trimmed);
      setModels(knownModels());
      setModelNoteMsg(`이 키로 쓸 수 있는 모델 ${list.length}개를 불러왔어요.`);
      if (list.length && !list.some((item) => item.id === model)) {
        setModelId(list[0].id);
        setModel(list[0].id);
      }
    } catch (thrown) {
      setModelErr(thrown instanceof Error ? thrown.message : '모델 목록을 불러오지 못했어요.');
    } finally {
      setModelBusy(false);
    }
  };

  const openModal = () => {
    setKey('');
    setShow(false);
    setError(null);
    setKeySaved(false);
    setTipOpen(false);
    setModelId(getModel());
    setModels(knownModels());
    setOpen(true);
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setApiKey(key);
    setSavedKey(key);
    setKeySaved(true);
    setError(null);
    void loadModels(key);
  };

  const clear = () => {
    clearApiKey();
    setKey('');
    setSavedKey('');
    setKeySaved(false);
    setModelNoteMsg(null);
    setModelErr(null);
  };

  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="AI 검토 연결" onClick={openModal}>
        <span className="set-row-name">AI 검토 연결</span>
        <span className={connected ? 'set-badge is-on' : 'set-badge'}>{connected ? '연결됨' : '미연결'}</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>

      {open ? (
        <SettingsDialog title="AI 검토 연결" onClose={() => setOpen(false)}>
          <form className="set-form" noValidate onSubmit={save}>
            <p className="set-note">
              Gemini API 키를 연결하면 실전에서 <b>✨ AI에게 검토 받기</b>를 쓸 수 있어요. 키는 이 기기에만 저장돼요.{' '}
              <button
                className="set-tip-btn"
                type="button"
                aria-expanded={tipOpen}
                onClick={() => setTipOpen((current) => !current)}
              >
                연결 방법
              </button>
            </p>
            {tipOpen ? (
              <div className="set-tip" role="note" aria-label="Gemini API 연결 방법">
                <ol>
                  <li>
                    <a href={API_KEY_URL} target="_blank" rel="noreferrer">
                      Google AI Studio
                    </a>
                    에 구글 계정으로 로그인해요.
                  </li>
                  <li>API 키 만들기(Create API key)를 눌러 키를 발급받아요.</li>
                  <li>발급된 키를 복사해서 아래 칸에 붙여넣고 저장을 눌러요.</li>
                </ol>
                <p>카드 등록 없이 무료 한도로 써요. 키는 다른 사람과 공유하지 마세요.</p>
              </div>
            ) : null}
            {connected ? (
              <p className="set-note" role="status">
                연결된 키: ••••{savedKey.slice(-4)} · 🟢 연결됨
              </p>
            ) : (
              <p className="set-note" role="status">
                ⚪ 아직 키가 없어요 — 연결 방법에서 무료로 발급받으세요.
              </p>
            )}

            <label className="set-label" htmlFor="gemModel">
              AI 모델
            </label>
            <select
              id="gemModel"
              className="set-input set-select"
              value={model}
              onChange={(event) => {
                setModelId(event.target.value);
                setModel(event.target.value);
              }}
            >
              {models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label} — {m.note}
                </option>
              ))}
            </select>
            <div className="ai-key-acts">
              <button
                className="set-btn"
                type="button"
                disabled={modelBusy}
                onClick={() => void loadModels(key || savedKey)}
              >
                {modelBusy ? '불러오는 중…' : '모델 불러오기'}
              </button>
            </div>

            <label className="set-label" htmlFor="gemKey">
              Gemini API 키
            </label>
            <div className="set-field">
              <input
                id="gemKey"
                className="set-input"
                type={show ? 'text' : 'password'}
                inputMode="text"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder={connected ? '새 키로 바꾸려면 입력' : 'AIza... 로 시작하는 Gemini API 키'}
                value={key}
                onChange={(event) => {
                  setKey(event.target.value);
                  setError(null);
                  setKeySaved(false);
                }}
              />
              <button
                className="set-eye"
                type="button"
                aria-label={show ? 'API 키 숨기기' : 'API 키 보기'}
                aria-pressed={show}
                onClick={() => setShow((current) => !current)}
              >
                {show ? <IconEyeOff className="set-eye-svg" /> : <IconEye className="set-eye-svg" />}
              </button>
            </div>
            {error ? (
              <p className="set-note is-warn" role="alert">
                {error}
              </p>
            ) : null}
            {modelNoteMsg ? (
              <p className="set-note" role="status">
                {modelNoteMsg}
                {modelNote(model) ? ` (${modelNote(model)})` : ''}
              </p>
            ) : null}
            {modelErr ? (
              <p className="set-note is-warn" role="alert">
                ⚠️ {modelErr}
              </p>
            ) : null}
            <p className="set-note">
              키 발급: <a href={API_KEY_URL} target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> — 카드 등록 없이 무료
              한도로 써요. 고른 모델을 이 키로 쓸 수 없으면 다른 모델로 자동으로 다시 시도해요.
            </p>
            <div className="set-actions">
              <button className="set-btn is-danger" type="button" onClick={clear} disabled={!connected && !key}>
                지우기
              </button>
              <button className="set-btn is-primary" type="submit">
                {keySaved ? '저장했어요 ✓' : '저장'}
              </button>
            </div>
          </form>
        </SettingsDialog>
      ) : null}
    </>
  );
}

/** 학습 기록 초기화 — 맞힌 문제 표시를 되돌린다 */
function ResetRow() {
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState<'word' | 'pattern' | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const askReset = (kind: 'word' | 'pattern') => {
    setDone(null);
    setAsk(kind);
  };

  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="학습 기록 초기화" onClick={() => setOpen(true)}>
        <span className="set-row-name">학습 기록</span>
        <span className="set-badge">맞힌 문제</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>

      {open ? (
        <SettingsDialog title="학습 기록" onClose={() => setOpen(false)}>
          <p className="set-note">
            초기화하면 맞힌 표시가 지워져 그 문제부터 다시 출제돼요. 모은 답변 · 실전 기록 · AI 검토는 지워지지 않아요.
          </p>
          {done ? (
            <p className="set-note" role="status">
              {done}
            </p>
          ) : null}
          <div className="set-actions">
            <button className="set-btn is-danger" type="button" onClick={() => askReset('word')}>
              맞힌 단어 초기화
            </button>
            <button className="set-btn is-danger" type="button" onClick={() => askReset('pattern')}>
              맞힌 패턴 초기화
            </button>
          </div>
          {ask ? (
            <div className="set-ask">
              <p className="set-ask-txt">{ask === 'word' ? '맞힌 단어 표시를 지울까요?' : '맞힌 패턴 표시를 지울까요?'}</p>
              <div className="set-actions">
                <button className="set-btn" type="button" onClick={() => setAsk(null)}>
                  취소
                </button>
                <button
                  className="set-btn is-primary"
                  type="button"
                  onClick={() => {
                    resetSolved(ask);
                    setDone(ask === 'word' ? '맞힌 단어 표시를 초기화했어요.' : '맞힌 패턴 표시를 초기화했어요.');
                    setAsk(null);
                  }}
                >
                  정말 초기화
                </button>
              </div>
            </div>
          ) : null}
        </SettingsDialog>
      ) : null}
    </>
  );
}

/** 영어 음성 — 아이폰 고음질 음성 안내 */
function VoiceRow() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="영어 음성" onClick={() => setOpen(true)}>
        <span className="set-row-name">영어 음성</span>
        <span className="set-badge">아이폰</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>
      {open ? (
        <SettingsDialog title="영어 음성" onClose={() => setOpen(false)}>
          <h4 className="voice-h">🔊 더 자연스러운 영어 음성 듣기 (아이폰)</h4>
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
          <p className="set-note">음성이 안 들리면 아이폰 측면의 무음 스위치가 꺼져 있는지 확인해 주세요.</p>
        </SettingsDialog>
      ) : null}
    </>
  );
}

/** 학습 콘텐츠 — DB 에서 내려오는 단어·패턴·레슨 개수와 다시 불러오기 */
function ContentRow({ content, onReloadContent }: { content: ContentState; onReloadContent: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="학습 콘텐츠" onClick={() => setOpen(true)}>
        <span className="set-row-name">학습 콘텐츠</span>
        <span className="set-badge">레슨 {content.lessonCount}</span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>
      {open ? (
        <SettingsDialog title="학습 콘텐츠" onClose={() => setOpen(false)}>
          <p className="set-note">
            단어 {content.wordCount} · 문장 패턴 {content.patternCount} · 문장 {content.sentenceCount} · 레슨 {content.lessonCount}
            {content.source === 'cache' ? ' (기기에 캐시된 사본)' : ''}
          </p>
          <ul className="settings-list">
            <li>단어·패턴·300문장·튜토리얼은 Supabase 표(es_content_items)에서 내려와요.</li>
            <li>
              노래처럼 저작권이 있는 콘텐츠는{' '}
              <b>{content.privateAllowed ? '지금 이 계정으로 열려 있어요' : '등록된 구글 계정으로 로그인해야 열려요'}</b>.
            </li>
            <li>처음 한 번: content_schema.sql → seed_content_1.sql → seed_content_2.sql → seed_content_3.sql → seed_content_private.sql 순서로 실행.</li>
          </ul>
          {content.note ? (
            <p className="set-note is-warn" role="status">
              {content.note}
            </p>
          ) : null}
          <button className="set-btn is-primary" type="button" onClick={onReloadContent}>
            콘텐츠 다시 불러오기
          </button>
        </SettingsDialog>
      ) : null}
    </>
  );
}

/**
 * 설정 — 리치봉봉(couples_budget v1.19.98) SettingsView 와 같은 배치.
 * 맨 위: 내 계정(이름·이메일·로그아웃). 그 아래: 누르면 팝업이 열리는 설정 줄
 * (내 기록 공유 · 화면 모드 · AI 검토 연결 · 학습 기록 · 영어 음성 · 학습 콘텐츠),
 * 맨 아래: 서비스 소개 · 변경이력.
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
  onOpenInfo,
  onOpenChangelog,
}: SettingsTabProps) {
  const initial = user ? (user.name || user.email || '나').slice(0, 1).toUpperCase() : 'G';

  return (
    <section id="tab-settings">
      <section className="card set-card" aria-label="내 계정">
        <div className="set-me">
          <span className="av av-lg set-me-av" aria-hidden="true">
            {user && user.avatar ? <img src={user.avatar} alt="" referrerPolicy="no-referrer" /> : initial}
          </span>
          <span className="set-me-txt">
            <b>{user ? user.name || '내 계정' : '구글 로그인'}</b>
            <i>{user ? user.email || '구글 계정' : '계정에 진도가 저장돼요'}</i>
          </span>
          {user ? (
            <button className="set-signout" type="button" onClick={onLogout}>
              로그아웃
            </button>
          ) : (
            <button className="set-signout is-login" type="button" onClick={onLogin}>
              Google로 로그인
            </button>
          )}
        </div>
        {cloudLoading ? <p className="set-note">계정 기록을 불러오는 중…</p> : null}
        {cloudNote ? (
          <p className="set-note is-warn" role="alert">
            {cloudNote}
          </p>
        ) : null}
      </section>

      <section className="card set-card set-list" aria-label="설정 항목">
        <ShareRow
          user={user}
          shareOn={shareOn}
          cloudNote={cloudNote}
          cloudLoading={cloudLoading}
          onToggleShare={onToggleShare}
        />
        <ThemeRow />
        <AiRow />
        <ResetRow />
        <VoiceRow />
        <ContentRow content={content} onReloadContent={onReloadContent} />
      </section>

      <section className="card set-card set-list" aria-label="앱 안내">
        <button className="set-row" type="button" aria-haspopup="dialog" aria-label="서비스 소개" onClick={() => onOpenInfo?.('about')}>
          <span className="set-row-name">서비스 소개</span>
          <span className="chev" aria-hidden="true">
            <IconChevron />
          </span>
        </button>
        <button className="set-row" type="button" aria-haspopup="dialog" aria-label="변경이력" onClick={() => onOpenChangelog?.()}>
          <span className="set-row-name">변경이력</span>
          <span className="set-badge">{APP_VERSION}</span>
          <span className="chev" aria-hidden="true">
            <IconChevron />
          </span>
        </button>
      </section>
    </section>
  );
}
