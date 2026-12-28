import { useEffect, useState } from 'react';
import { PATTERNS } from '../data/patterns';
import { WORDS } from '../data/words';
import { categoryDialogueCounts } from '../lib/dashboard';
import { subscribeContent } from '../lib/contentStore';
import type { CloudUser } from '../lib/cloud';
import { questionByQid } from '../lib/quiz';
import { ALL_RESET_ITEMS, dayLabel, solvedQuiz, type ResetItem } from '../lib/storage';
import type { ExamRecord } from '../lib/types';
import ExamLogTab from './ExamLogTab';
import OthersTab from './OthersTab';
import { IconClose } from './Icons';

interface StatsTabProps {
  onReset: (items: ResetItem[]) => void;
  /** 실전 모드 제출 기록 */
  examRecords: ExamRecord[];
  onSpeak: (text: string, rate: number) => void;
  onRemoveExam: (id: string) => void;
  onStartExam: () => void;
  /** 구글 로그인한 사람 (없으면 null) */
  user: CloudUser | null;
  onLogin: () => void;
  cloudNote: string | null;
  /** 처음 열 때 보여 줄 세그먼트 — 대시보드에서 ‘다른 사람 기록’으로 바로 올 때 쓴다 */
  initialSegment?: StatsSegment;
}

const SEGMENTS = [
  { id: 'summary', label: '요약' },
  { id: 'exam', label: '실전 기록' },
  { id: 'others', label: '👥 다른 사람 기록' },
] as const;

type Segment = (typeof SEGMENTS)[number]['id'];

/** 초기화 팝업 체크박스 항목 — 고른 것만 지운다 */
const RESET_OPTIONS: { id: ResetItem; label: string; desc: string }[] = [
  { id: 'tutorial', label: '튜토리얼 학습 진행율', desc: '완료한 다이얼로그 표시' },
  { id: 'words', label: '맞힌 단어', desc: '맞힌 단어 표시와 날짜' },
  { id: 'patterns', label: '맞힌 문장 패턴', desc: '맞힌 패턴 표시와 날짜' },
  { id: 'exam', label: '실전 기록', desc: '실전 모드 제출 답변과 기록' },
  { id: 'tutorialLog', label: '튜토리얼 실전 답변', desc: '예전에 제출한 튜토리얼 답변' },
  { id: 'sentences', label: '문장 마스터·별표·답변', desc: '300문장 마스터, 별표, 쓴 답변과 피드백' },
  { id: 'streak', label: '연속 학습일', desc: '연속 학습일 수치' },
];

/** 기록 화면의 세그먼트 — App 이 ‘다른 사람 기록’으로 바로 열 때도 같은 이름을 쓴다 */
export type StatsSegment = Segment;

/** 맞힌 문제를 최근에 맞힌 순서로 — 같은 단어/패턴은 하나로 묶는다 */
function examWhenLabel(at: number): string {
  try {
    return new Date(at).toLocaleString('ko-KR', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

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

/** 기록 — 요약 화면. 다른 사람 기록은 대시보드에서 바로 들어온다 (상단 탭바 없음, v3.6.20). */
export default function StatsTab({
  onReset,
  examRecords,
  onSpeak,
  onRemoveExam,
  onStartExam,
  user,
  onLogin,
  cloudNote,
  initialSegment,
}: StatsTabProps) {
  const [segment] = useState<Segment>(initialSegment ?? 'summary');
  const [resetOpen, setResetOpen] = useState(false);
  const [resetChecked, setResetChecked] = useState<Record<ResetItem, boolean>>(() =>
    Object.fromEntries(ALL_RESET_ITEMS.map((id) => [id, true])) as Record<ResetItem, boolean>,
  );
  /* 맞힌 단어·문장 패턴은 상단 카드를 누르면 검색 되는 팝업으로 본다 (v3.6.17) */
  const [masterPopup, setMasterPopup] = useState<'word' | 'pattern' | null>(null);
  const [masterQuery, setMasterQuery] = useState('');
  /* 실전 답변은 상단 개수 카드를 누르면 질문·답변 팝업으로 본다 (v3.6.26) */
  const [examPopup, setExamPopup] = useState(false);
  const [examQuery, setExamQuery] = useState('');
  /* 학습 진행율은 유형별로 접었다 펼 수 있다 — 생활영어 포함 전부 접힌 상태가 기본 */
  const [openCats, setOpenCats] = useState<Record<string, boolean>>({});
  /* 콘텐츠가 늦게 도착하면 숫자를 다시 센다 (v3.3.0) */
  const [, setContentRev] = useState(0);
  useEffect(() => subscribeContent(() => setContentRev((n) => n + 1)), []);
  /* 팝업이 열리면 배경 스크롤을 잠그고 Esc로 닫는다 */
  useEffect(() => {
    if (!masterPopup && !resetOpen && !examPopup) return;
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMasterPopup(null);
      setResetOpen(false);
      setExamPopup(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [masterPopup, resetOpen, examPopup]);

  const words = masteredList('word');
  const patterns = masteredList('pattern');
  /* v3.6.8 — 카테고리마다 총 몇 개 다이얼로그가 있는지 */
  const catDialogues = categoryDialogueCounts();

  return (
    <section id="tab-stats">
      {segment === 'summary' && (
        <>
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
            <button
              className="stat-card is-tap"
              type="button"
              aria-haspopup="dialog"
              aria-label={'실전 답변 ' + examRecords.length + '개 질문과 답변 보기'}
              onClick={() => { setExamQuery(''); setExamPopup(true); }}
            >
              <div className="stat-val">
                {examRecords.length}
                <span className="stat-total">개</span>
              </div>
              <div className="stat-lbl">실전 답변</div>
              <div className="stat-pct stat-pct-link">질문·답변 보기 ›</div>
            </button>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>
              학습 진행율{' '}
              <span className="master-count">
                {catDialogues.done}/{catDialogues.total} (
                {catDialogues.total ? Math.round((catDialogues.done / catDialogues.total) * 100) : 0}%)
              </span>
            </h3>
            <p className="prog-note">
              유형을 누르면 카테고리별 다이얼로그 진행율이 프로그레스바로 펼쳐져요. 푼 개수는 완료한
              다이얼로그 수예요.
            </p>
            <div className="prog-total">
              <div className="prog-track prog-track-lg">
                <div
                  className="prog-fill"
                  style={{
                    width: (catDialogues.total ? (catDialogues.done / catDialogues.total) * 100 : 0) + '%',
                  }}
                />
              </div>
            </div>
            {catDialogues.modes.map((mode) => {
              const open = openCats[mode.id] ?? false;
              const modePct = mode.total ? Math.round((mode.done / mode.total) * 100) : 0;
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
                    <span>
                      {mode.done}/{mode.total} ({modePct}%)
                    </span>
                    <i className="cat-count-chev" aria-hidden="true">
                      {open ? '▲' : '▼'}
                    </i>
                  </button>
                  <div className="prog-track" aria-hidden="true">
                    <div className="prog-fill" style={{ width: modePct + '%' }} />
                  </div>
                  {open ? (
                    <div className="cat-prog-list">
                      {mode.categories.map((cat) => {
                        const pct = cat.count ? Math.round((cat.done / cat.count) * 100) : 0;
                        return (
                          <div key={cat.id} className="prog-row cat-prog-row">
                            <div className="prog-head">
                              <span>
                                {cat.icon} {cat.label}
                                {cat.mine ? ' · 내 항목' : cat.shared ? ' · 공유' : ''}
                              </span>
                              <span>
                                {cat.done}/{cat.count} ({pct}%)
                              </span>
                            </div>
                            <div className="prog-track">
                              <div className="prog-fill" style={{ width: pct + '%' }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <button
              className="btn"
              style={{ color: '#E11D48' }}
              aria-haspopup="dialog"
              onClick={() => setResetOpen(true)}
            >
              학습 기록 초기화
            </button>
          </div>
        </>
      )}

      {segment === 'exam' && (
        <ExamLogTab records={examRecords} onSpeak={onSpeak} onRemove={onRemoveExam} onStartExam={onStartExam} />
      )}

      {segment === 'others' && <OthersTab user={user} onLogin={onLogin} cloudNote={cloudNote} />}
      {resetOpen
        ? (() => {
            const picked = RESET_OPTIONS.filter((option) => resetChecked[option.id]);
            const allOn = picked.length === RESET_OPTIONS.length;
            const close = () => setResetOpen(false);
            return (
              <div className="dialog-wrap">
                <button className="backdrop" type="button" aria-label="닫기" onClick={close} />
                <div
                  className="dialog master-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-label="학습 기록 초기화 항목 선택"
                >
                  <div className="invite-head">
                    <h3>학습 기록 초기화</h3>
                    <button className="icon-btn" type="button" aria-label="닫기" onClick={close}>
                      <IconClose />
                    </button>
                  </div>
                  <p className="reset-note">
                    초기화할 항목을 골라 주세요. 고른 항목만 지워지고 되돌릴 수 없어요.
                  </p>
                  <label className="reset-row reset-row-all">
                    <input
                      type="checkbox"
                      checked={allOn}
                      onChange={(event) =>
                        setResetChecked(
                          Object.fromEntries(
                            ALL_RESET_ITEMS.map((id) => [id, event.target.checked]),
                          ) as Record<ResetItem, boolean>,
                        )
                      }
                    />
                    <span>
                      <b>전체 선택</b>
                    </span>
                  </label>
                  <div className="reset-list">
                    {RESET_OPTIONS.map((option) => (
                      <label key={option.id} className="reset-row">
                        <input
                          type="checkbox"
                          checked={resetChecked[option.id]}
                          onChange={(event) =>
                            setResetChecked((prev) => ({ ...prev, [option.id]: event.target.checked }))
                          }
                        />
                        <span>
                          <b>{option.label}</b>
                          <small>{option.desc}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="reset-actions">
                    <button className="btn" type="button" onClick={close}>
                      취소
                    </button>
                    <button
                      className="btn"
                      type="button"
                      disabled={picked.length === 0}
                      style={{
                        background: '#E11D48',
                        borderColor: '#E11D48',
                        color: '#fff',
                        opacity: picked.length === 0 ? 0.45 : 1,
                      }}
                      onClick={() => {
                        setResetOpen(false);
                        onReset(picked.map((option) => option.id));
                      }}
                    >
                      {picked.length}개 항목 초기화
                    </button>
                  </div>
                </div>
              </div>
            );
          })()
        : null}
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
      {examPopup
        ? (() => {
            const all = examRecords.slice().sort((a, b) => b.at - a.at);
            const q = examQuery.trim().toLowerCase();
            const rows = q
              ? all.filter((r) =>
                  [r.qEn, r.qKo, r.answer, r.catLabel, r.modeLabel || '']
                    .join(' ')
                    .toLowerCase()
                    .includes(q),
                )
              : all;
            const close = () => setExamPopup(false);
            return (
              <div className="dialog-wrap">
                <button className="backdrop" type="button" aria-label="닫기" onClick={close} />
                <div
                  className="dialog master-dialog"
                  role="dialog"
                  aria-modal="true"
                  aria-label="실전 답변 질문과 답변"
                >
                  <div className="invite-head">
                    <h3>
                      실전 답변 <span className="master-count">{all.length}개</span>
                    </h3>
                    <button className="icon-btn" type="button" aria-label="닫기" onClick={close}>
                      <IconClose />
                    </button>
                  </div>
                  <input
                    className="master-search"
                    type="search"
                    value={examQuery}
                    placeholder="질문이나 답변으로 찾기"
                    aria-label="실전 답변 검색"
                    onChange={(event) => setExamQuery(event.target.value)}
                  />
                  {all.length === 0 ? (
                    <p className="master-empty">실전 모드에서 답변을 제출하면 여기에 질문과 함께 쌓여요.</p>
                  ) : rows.length === 0 ? (
                    <p className="master-empty">‘{examQuery.trim()}’에 맞는 답변이 없어요.</p>
                  ) : (
                    <div className="exam-answer-list">
                      {rows.map((record) => (
                        <article className="exam-answer-item" key={record.id}>
                          <div className="exam-log-tags">
                            {record.modeLabel ? (
                              <span className="type-badge is-mode">{record.modeLabel}</span>
                            ) : null}
                            <span className="type-badge">{record.catLabel}</span>
                            <span className="exam-log-when">{examWhenLabel(record.at)}</span>
                          </div>
                          <p className="exam-log-q">{record.qEn}</p>
                          {record.qKo ? <p className="exam-log-q-ko">{record.qKo}</p> : null}
                          <p className="exam-log-a">
                            <b>내 답변</b> {record.answer}
                          </p>
                        </article>
                      ))}
                    </div>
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
