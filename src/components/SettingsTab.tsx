import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { APP_VERSION } from '../lib/version';
import { IconCheck, IconChevron, IconClose, IconEye, IconEyeOff } from './Icons';
import {
  AI_PROVIDERS,
  API_KEY_URL,
  fetchModels,
  knownModels,
  modelNote,
  providerLabel,
  readAiSettings,
  saveAiSettings,
  type AiProvider,
  type AiSettings,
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

/** AI 연결 — 리치봉봉처럼 Codex·Claude·Gemini 중 쓸 AI를 고르고 그 키·모델만 넣는다. 키는 이 기기에만 저장. */
function AiRow() {
  const uid = useId();
  const [saved, setSaved] = useState<AiSettings>(() => readAiSettings());
  const [provider, setProvider] = useState<AiProvider>(saved.provider);
  const [models, setModels] = useState<Record<AiProvider, string>>(saved.models);
  const [inputs, setInputs] = useState<Record<AiProvider, string>>({ codex: '', claude: '', gemini: '' });
  const [show, setShow] = useState<Record<AiProvider, boolean>>({ codex: false, claude: false, gemini: false });
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [geminiModels, setGeminiModels] = useState<GeminiModel[]>(() => knownModels());
  const [modelBusy, setModelBusy] = useState(false);
  const connected = saved.keys[saved.provider].length > 0;

  const openModal = () => {
    const current = readAiSettings();
    setSaved(current);
    setProvider(current.provider);
    setModels(current.models);
    setInputs({ codex: '', claude: '', gemini: '' });
    setShow({ codex: false, claude: false, gemini: false });
    setNote(null);
    setGeminiModels(knownModels());
    setOpen(true);
  };
  const closeModal = () => {
    setOpen(false);
    setInputs({ codex: '', claude: '', gemini: '' });
    setNote(null);
  };
  const persist = (next: AiSettings) => {
    saveAiSettings(next);
    setSaved(next);
    setNote('이 기기에 저장했어요.');
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const keys = { ...saved.keys };
    (Object.keys(inputs) as AiProvider[]).forEach((item) => {
      const trimmed = inputs[item].trim();
      if (trimmed) keys[item] = trimmed;
    });
    persist({ provider, keys, models });
    setInputs({ codex: '', claude: '', gemini: '' });
    if (provider === 'gemini' && keys.gemini) void loadGeminiModels(keys.gemini);
  };
  const clearKey = (item: AiProvider) => {
    persist({ provider, models, keys: { ...saved.keys, [item]: '' } });
  };
  const loadGeminiModels = async (value: string) => {
    if (!value.trim()) { setNote('먼저 Gemini API 키를 넣어 주세요.'); return; }
    setModelBusy(true);
    try {
      const list = await fetchModels(value.trim());
      setGeminiModels(knownModels());
      setNote(`이 키로 쓸 수 있는 모델 ${list.length}개를 불러왔어요.`);
      if (list.length && !list.some((item) => item.id === models.gemini)) {
        setModels((current) => ({ ...current, gemini: list[0].id }));
      }
    } catch (thrown) {
      setNote(thrown instanceof Error ? thrown.message : '모델 목록을 불러오지 못했어요.');
    } finally {
      setModelBusy(false);
    }
  };

  return (
    <>
      <button className="set-row" type="button" aria-haspopup="dialog" aria-label="AI 연결" onClick={openModal}>
        <span className="set-row-name">AI 연결</span>
        <span className={connected ? 'set-badge is-on' : 'set-badge'}>
          {connected ? `${providerLabel(saved.provider)} 연결됨` : '미연결'}
        </span>
        <span className="chev" aria-hidden="true">
          <IconChevron />
        </span>
      </button>

      {open ? (
        <SettingsDialog title="AI 연결" onClose={closeModal}>
          <form className="set-form" noValidate onSubmit={submit}>
            <p className="set-note">키를 연결하면 실전에서 ✨ AI에게 검토 받기를 쓸 수 있어요. 키는 이 기기에만 저장돼요.</p>
            <label className="set-label" htmlFor={`${uid}-ai-provider`}>
              사용할 AI
            </label>
            <select
              id={`${uid}-ai-provider`}
              className="set-input set-select"
              value={provider}
              onChange={(event) => setProvider(event.target.value as AiProvider)}
            >
              {AI_PROVIDERS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                  {saved.keys[item.id] ? ' (연결됨)' : ''}
                </option>
              ))}
            </select>
            {/* 사용할 AI를 먼저 고르면 그 AI의 키·모델 칸만 보인다 */}
            {AI_PROVIDERS.filter((item) => item.id === provider).map((item) => (
              <div key={item.id}>
                <label className="set-label" htmlFor={`${uid}-${item.id}-key`}>
                  {item.keyLabel}
                  {saved.keys[item.id] ? ` · 연결된 키 ••••${saved.keys[item.id].slice(-4)}` : ''}
                </label>
                <div className="set-field">
                  <input
                    id={`${uid}-${item.id}-key`}
                    className="set-input"
                    type={show[item.id] ? 'text' : 'password'}
                    autoComplete="off"
                    autoCapitalize="none"
                    autoCorrect="none"
                    spellCheck={false}
                    placeholder={saved.keys[item.id] ? '새 키로 바꾸려면 입력' : 'API 키 붙여넣기'}
                    value={inputs[item.id]}
                    onChange={(event) => setInputs((current) => ({ ...current, [item.id]: event.target.value }))}
                  />
                  <button
                    className="set-eye"
                    type="button"
                    aria-label={show[item.id] ? 'API 키 숨기기' : 'API 키 보기'}
                    aria-pressed={show[item.id]}
                    onClick={() => setShow((current) => ({ ...current, [item.id]: !current[item.id] }))}
                  >
                    {show[item.id] ? <IconEyeOff className="set-eye-svg" /> : <IconEye className="set-eye-svg" />}
                  </button>
                </div>
                <label className="set-label" htmlFor={`${uid}-${item.id}-model`}>
                  {item.label} 모델
                </label>
                {item.id === 'gemini' ? (
                  <>
                    <select
                      id={`${uid}-${item.id}-model`}
                      className="set-input set-select"
                      value={geminiModels.some((option) => option.id === models.gemini) ? models.gemini : geminiModels[0]?.id}
                      onChange={(event) => setModels((current) => ({ ...current, gemini: event.target.value }))}
                    >
                      {geminiModels.map((m) => (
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
                        onClick={() => void loadGeminiModels(inputs.gemini || saved.keys.gemini)}
                      >
                        {modelBusy ? '불러오는 중…' : '모델 불러오기'}
                      </button>
                    </div>
                    <p className="set-note">
                      키 발급: <a href={API_KEY_URL} target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> — 카드 등록 없이 무료
                      한도로 써요.{modelNote(models.gemini) ? ` (${modelNote(models.gemini)})` : ''}
                    </p>
                  </>
                ) : (
                  <input
                    id={`${uid}-${item.id}-model`}
                    className="set-input"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    autoCorrect="none"
                    spellCheck={false}
                    value={models[item.id]}
                    onChange={(event) => setModels((current) => ({ ...current, [item.id]: event.target.value }))}
                  />
                )}
                {saved.keys[item.id] ? (
                  <button className="set-btn is-danger" type="button" onClick={() => clearKey(item.id)}>
                    {item.label} 연결 해제
                  </button>
                ) : null}
              </div>
            ))}
            {note ? (
              <p className="set-note" role="status">
                {note}
              </p>
            ) : null}
            <div className="set-actions">
              <button className="set-btn" type="button" onClick={closeModal}>
                닫기
              </button>
              <button className="set-btn is-primary" type="submit">
                저장하기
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
 * (내 기록 공유 · 화면 모드 · AI 연결 · 학습 기록 · 영어 음성 · 학습 콘텐츠),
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
