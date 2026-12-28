import { useEffect, useState } from 'react';
import { PATTERNS } from '../data/patterns';
import { WORDS } from '../data/words';
import { categoryDialogueCounts } from '../lib/dashboard';
import { subscribeContent } from '../lib/contentStore';
import type { CloudUser } from '../lib/cloud';
import { lessonLevel } from '../lib/lessonLevel';
import { questionByQid } from '../lib/quiz';
import { dayLabel, getBestCombo, solvedQuiz } from '../lib/storage';
import { tutorialProgress } from '../lib/tutorialProgress';
import type { ExamRecord, TutorialRecord } from '../lib/types';
import ExamLogTab from './ExamLogTab';
import AiReviewBox from './AiReviewBox';
import OthersTab from './OthersTab';
import { IconClose } from './Icons';

interface StatsTabProps {
  onReset: () => void;
  /** 실전 모드 제출 기록 */
  examRecords: ExamRecord[];
  onSpeak: (text: string, rate: number) => void;
  onRemoveExam: (id: string) => void;
  onStartExam: () => void;
  /** 튜토리얼 5단계 실전 답변 */
  tutorialRecords: TutorialRecord[];
  onRemoveTutorial: (id: string) => void;
  /** 구글 로그인한 사람 (없으면 null) */
  user: CloudUser | null;
  /** 내 기록 공유(share_enabled) 켜짐 여부 */
  shareOn: boolean;
  onToggleShare: () => void;
  onLogin: () => void;
  cloudNote: string | null;
  cloudLoading: boolean;
  /** 처음 열 때 보여 줄 세그먼트 — 대시보드에서 ‘다른 사람 기록’으로 바로 올 때 쓴다 */
  initialSegment?: StatsSegment;
}

const SEGMENTS = [
  { id: 'summary', label: '요약' },
  { id: 'exam', label: '실전 기록' },
  { id: 'tutorial', label: '튜토리얼 답변' },
  { id: 'others', label: '👥 다른 사람 기록' },
] as const;

type Segment = (typeof SEGMENTS)[number]['id'];

/** 기록 화면의 세그먼트 — App 이 ‘다른 사람 기록’으로 바로 열 때도 같은 이름을 쓴다 */
export type StatsSegment = Segment;

/** 맞힌 문제를 최근에 맞힌 순서로 — 같은 단어/패턴은 하나로 묶는다 */
function masteredList(kind: 'word' | 'pattern') {
  const list = solvedQuiz(kind)
    .slice()
    .sort((a, b) => (b.mark.masteredAt || '').localeCompare(a.mark.masteredAt || ''));
  const seen: string[] = [];
  const out: { qid: string; term: string; gloss: string; day: string }[] = [];
  list.forEach(({ qid, mark }) => {
    const q = questionByQid(qid);
    if (!q || seen.indexOf(q.term) >= 0) return;
    seen.push(q.term);
    out.push({ qid, term: q.term, gloss: q.gloss, day: dayLabel(mark.masteredAt) });
  });
  return { rows: out, problems: list.length };
}

/** 기록 — 요약 · 실전 기록 · 튜토리얼 답변을 한 화면에서 세그먼트로 본다. */
export default function StatsTab({
  onReset,
  examRecords,
  onSpeak,
  onRemoveExam,
  onStartExam,
  tutorialRecords,
  onRemoveTutorial,
  user,
  shareOn,
  onToggleShare,
  onLogin,
  cloudNote,
  cloudLoading,
  initialSegment,
}: StatsTabProps) {
  const [segment, setSegment] = useState<Segment>(initialSegment ?? 'summary');
  const [confirmReset, setConfirmReset] = useState(false);
  /* 맞힌 단어·문장 패턴은 상단 카드를 누르면 검색 되는 팝업으로 본다 (v3.6.17) */
  const [masterPopup, setMasterPopup] = useState<'word' | 'pattern' | null>(null);
  const [masterQuery, setMasterQuery] = useState('');
  /* 카테고리별 다이얼로그는 유형별로 접었다 펼 수 있다 — 첫 유형만 기본으로 펼친다 */
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({});
  /* 콘텐츠가 늦게 도착하면 숫자를 다시 센다 (v3.3.0) */
  const [, setContentRev] = useState(0);
  useEffect(() => subscribeContent(() => setContentRev((n) => n + 1)), []);
  /* 맞힌 단어·패턴 팝업이 열리면 배경 스크롤을 잠그고 Esc로 닫는다 */
  useEffect(() => {
    if (!masterPopup) return;
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMasterPopup(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [masterPopup]);

  const bestCombo = getBestCombo();

  const words = masteredList('word');
  const patterns = masteredList('pattern');
  /* v3.5.2 — 상황별 문장 대신 '튜토리얼 학습 진행율' (실전 답변까지 낸 레슨 수) */
  const tut = tutorialProgress();
  /* v3.5.3 — 레벨도 300문장이 아니라 튜토리얼 레슨 완료 수로 매긴다 */
  const lv = lessonLevel(tut.done, tut.total);
  const levelNote = !tut.total
    ? '레슨이 도착하면 진행율이 바로 보여요'
    : tut.done >= tut.total
      ? '튜토리얼 전체 완료 — 모든 레슨을 마쳤어요 🎉'
      : lv.nextName
        ? '다음 레벨 ' + lv.nextName + '까지 ' + lv.toNext + '레슨'
        : '남은 레슨 ' + (tut.total - tut.done) + '개';

  /* v3.6.8 — 카테고리마다 총 몇 개 다이얼로그가 있는지 */
  const catDialogues = categoryDialogueCounts();
  const examByMode = new Map<string, number>();
  examRecords.forEach((record) => {
    const key = record.modeLabel || '기타';
    examByMode.set(key, (examByMode.get(key) || 0) + 1);
  });

  return (
    <section id="tab-stats">
      <div className="seg-row is-scroll" role="tablist" aria-label="학습 기록 보기">
        {SEGMENTS.map((s) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={segment === s.id}
            className={'seg-btn' + (segment === s.id ? ' is-on' : '')}
            onClick={() => setSegment(s.id)}
          >
            {s.label}
            {s.id === 'exam' ? ' ' + examRecords.length : ''}
          </button>
        ))}
      </div>

      {segment === 'summary' && (
        <>
          <div className="card share-card">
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
                ? '구글 로그인하면 다른 사람에게 내 학습 요약을 보여 줄 수 있어요.'
                : cloudLoading
                  ? '계정 기록을 불러오는 중…'
                  : shareOn
                    ? '다른 사람이 내 학습 요약을 볼 수 있어요 — 기록 → 👥 다른 사람 기록'
                    : '내 기록은 나만 볼 수 있어요.'}
            </p>
            {cloudNote ? <p className="share-err">{cloudNote}</p> : null}
          </div>

          <div
            className="card level-card"
            style={{ background: 'linear-gradient(135deg,#3182F6 0%,#1B64DA 100%)', color: '#fff', border: 0 }}
          >
            <div className="level-rank" style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, marginBottom: 3 }}>
              현재 레벨 · {lv.name}
            </div>
            <div className="level-main" style={{ fontSize: 23, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>
              {tut.total
                ? tut.done + '/' + tut.total + ' 레슨 완료 · 튜토리얼 전체 ' + tut.pct + '%'
                : '튜토리얼 레슨을 불러오는 중이에요'}
            </div>
            <div className="level-next" style={{ fontSize: 12, fontWeight: 600, opacity: 0.9, marginBottom: 8 }}>
              {levelNote}
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.24)', borderRadius: 99, overflow: 'hidden' }}>
              <div
                className="level-bar"
                style={{ height: '100%', width: tut.pct + '%', background: '#fff', borderRadius: 99 }}
              />
            </div>
          </div>

          <div className="stat-grid">
            <button
              className="stat-card is-tap"
              type="button"
              aria-haspopup="dialog"
              aria-label={'맞힌 단어 ' + words.rows.length + '개 전체 보기'}
              onClick={() => { setMasterQuery(''); setMasterPopup('word'); }}
            >
              <div className="stat-val">
                {words.rows.length}
                <span className="stat-total">/{WORDS.length}</span>
              </div>
              <div className="stat-lbl">맞힌 단어</div>
              <div className="stat-bar" aria-hidden="true">
                <span style={{ width: (WORDS.length ? (words.rows.length / WORDS.length) * 100 : 0) + '%' }} />
              </div>
              <div className="stat-pct">{WORDS.length ? Math.round((words.rows.length / WORDS.length) * 100) : 0}%</div>
            </button>
            <button
              className="stat-card is-tap"
              type="button"
              aria-haspopup="dialog"
              aria-label={'맞힌 문장 패턴 ' + patterns.rows.length + '개 전체 보기'}
              onClick={() => { setMasterQuery(''); setMasterPopup('pattern'); }}
            >
              <div className="stat-val">
                {patterns.rows.length}
                <span className="stat-total">/{PATTERNS.length}</span>
              </div>
              <div className="stat-lbl">맞힌 문장 패턴</div>
              <div className="stat-bar is-purple" aria-hidden="true">
                <span style={{ width: (PATTERNS.length ? (patterns.rows.length / PATTERNS.length) * 100 : 0) + '%' }} />
              </div>
              <div className="stat-pct">{PATTERNS.length ? Math.round((patterns.rows.length / PATTERNS.length) * 100) : 0}%</div>
            </button>
            <div className="stat-card">
              <div className="stat-val">{bestCombo}</div>
              <div className="stat-lbl">최고 콤보 ⚡</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>
              카테고리별 다이얼로그{' '}
              <span className="master-count">총 {catDialogues.total}개</span>
            </h3>
            {catDialogues.modes.map((mode, modeIndex) => {
              const open = openCats[mode.id] ?? modeIndex === 0;
              return (
                <div key={mode.id} className="cat-count-group">
                  <button
                    className={'cat-count-head' + (open ? ' is-open' : '')}
                    type="button"
                    aria-expanded={open}
                    aria-label={mode.label + ' 카테고리 ' + (open ? '접기' : '펼치기')}
                    onClick={() => setOpenCats((prev) => ({ ...prev, [mode.id]: !open }))}
                  >
                    <b>
                      {mode.icon} {mode.label}
                    </b>
                    <span>{mode.total}개</span>
                    <i className="cat-count-chev" aria-hidden="true">
                      {open ? '▲' : '▼'}
                    </i>
                  </button>
                  {open ? (
                    <ul className="mode-count-list">
                      {mode.categories.map((cat) => (
                        <li key={cat.id}>
                          <b>
                            {cat.icon} {cat.label}
                            {cat.mine ? ' · 내 항목' : cat.shared ? ' · 공유' : ''}
                          </b>
                          <span>{cat.count}개</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>유형별 실전 기록</h3>
            {examRecords.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                실전 모드에서 답변을 제출하면 유형별로 여기에 쌓여요.
              </p>
            ) : (
              <ul className="mode-count-list">
                {[...examByMode.entries()].map(([label, count]) => (
                  <li key={label}>
                    <b>{label}</b>
                    <span>{count}건</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>
              튜토리얼 학습 진행율{' '}
              <span className="master-count">
                {tut.done}/{tut.total} ({tut.pct}%)
              </span>
            </h3>
            <p className="prog-note">
              튜토리얼 학습에서 실전 답변까지 제출한 레슨이에요. 레슨 하나를 마치면 유형별 진행율이 1개씩 올라가요.
            </p>
            <div className="prog-total">
              <div className="prog-track prog-track-lg">
                <div className="prog-fill" style={{ width: tut.pct + '%' }} />
              </div>
            </div>
            {tut.modes.map((mode) => (
              <div key={mode.id} className="prog-row">
                <div className="prog-head">
                  <span>
                    {mode.icon} {mode.label}
                  </span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {mode.done}/{mode.total} ({mode.pct}%)
                  </span>
                </div>
                <div className="prog-track">
                  <div className="prog-fill" style={{ width: mode.pct + '%' }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <button className="btn" style={{ color: '#E11D48' }} onClick={() => setConfirmReset(true)}>
              학습 기록 초기화
            </button>
            {confirmReset && (
              <div style={{ marginTop: 10, display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button className="btn" onClick={() => setConfirmReset(false)}>
                  취소
                </button>
                <button
                  className="btn"
                  style={{ background: '#E11D48', borderColor: '#E11D48', color: '#fff' }}
                  onClick={() => {
                    setConfirmReset(false);
                    onReset();
                  }}
                >
                  정말 초기화
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {segment === 'exam' && (
        <ExamLogTab records={examRecords} onSpeak={onSpeak} onRemove={onRemoveExam} onStartExam={onStartExam} />
      )}

      {segment === 'tutorial' && (
        <div className="card">
          <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>튜토리얼 실전 답변 {tutorialRecords.length}건</h3>
          <p style={{ margin: '0 0 10px', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
            튜토리얼 5단계 실전에서 제출한 답변이에요. 질문 · 내 답변 · 유형/카테고리 · 날짜를 함께 보관해요.
          </p>
          {tutorialRecords.length === 0 ? (
            <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
              아직 저장한 답변이 없어요. 튜토리얼 학습 5단계에서 답을 제출해 보세요.
            </p>
          ) : (
            <ul className="tut-log">
              {tutorialRecords.map((r) => (
                <li key={r.id}>
                  <div className="tut-log-head">
                    <span className="type-badge">{r.modeLabel}</span>
                    <span className="tut-log-date">{dayLabel(new Date(r.at).toISOString())}</span>
                    <button className="btn tut-log-del" type="button" onClick={() => onRemoveTutorial(r.id)}>
                      삭제
                    </button>
                  </div>
                  <p className="tut-log-q">{r.qEn}</p>
                  <p className="tut-log-a">{r.answer}</p>
                  <p className="tut-log-meta">
                    {r.catLabel} · {r.lessonTitle}
                  </p>
                  {r.aiReview ? (
                    <details className="log-detail">
                      <summary>AI 검토 다시 보기</summary>
                      <AiReviewBox review={r.aiReview} onSpeak={(t) => onSpeak(t, 1)} />
                    </details>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
          <p style={{ margin: '10px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
            ✨ AI 검토는 그 답변을 낸 실전 화면에서 <b>✨ AI에게 검토 받기</b>를 눌렀을 때만 받을 수 있어요. 받은 검토는
            위 목록의 그 답변에 그대로 남습니다.
          </p>
        </div>
      )}

      {segment === 'others' && <OthersTab user={user} onLogin={onLogin} cloudNote={cloudNote} />}
      {masterPopup
        ? (() => {
            const isWord = masterPopup === 'word';
            const title = isWord ? '맞힌 단어' : '맞힌 문장 패턴';
            const allRows = isWord ? words.rows : patterns.rows;
            const q = masterQuery.trim().toLowerCase();
            const rows = q
              ? allRows.filter(
                  (row) => row.term.toLowerCase().includes(q) || row.gloss.toLowerCase().includes(q),
                )
              : allRows;
            const close = () => setMasterPopup(null);
            return (
              <div className="dialog-wrap">
                <button className="backdrop" type="button" aria-label="닫기" onClick={close} />
                <div
                  className="dialog master-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-label={title + ' 전체 목록'}
                >
                  <div className="invite-head">
                    <h3>
                      {title} <span className="master-count">{allRows.length}개</span>
                    </h3>
                    <button className="icon-btn" type="button" aria-label="닫기" onClick={close}>
                      <IconClose />
                    </button>
                  </div>
                  <input
                    className="master-search"
                    type="search"
                    value={masterQuery}
                    placeholder={isWord ? '단어나 뜻으로 찾기' : '패턴이나 뜻으로 찾기'}
                    aria-label={title + ' 검색'}
                    onChange={(event) => setMasterQuery(event.target.value)}
                  />
                  {allRows.length === 0 ? (
                    <p className="master-empty">
                      {isWord
                        ? '단어 문제를 맞히면 여기에 날짜와 함께 쌓여요.'
                        : '문장 패턴 문제를 맞히면 여기에 날짜와 함께 쌓여요.'}
                    </p>
                  ) : rows.length === 0 ? (
                    <p className="master-empty">‘{masterQuery.trim()}’에 맞는 항목이 없어요.</p>
                  ) : (
                    <ul className="master-list master-list-scroll">
                      {rows.map((row) => (
                        <li key={row.qid}>
                          <b>{row.term}</b>
                          <span>{row.gloss}</span>
                          <i>{row.day}</i>
                        </li>
                      ))}
                    </ul>
                  )}
                  {q && rows.length > 0 ? (
                    <p className="master-search-count">{rows.length}개 찾았어요</p>
                  ) : null}
                </div>
              </div>
            );
          })()
        : null}
    </section>
  );
}
