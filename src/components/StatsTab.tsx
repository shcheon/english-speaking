import { useEffect, useState } from 'react';
import { PATTERNS } from '../data/patterns';
import { SITUATIONS } from '../data/situations';
import { WORDS } from '../data/words';
import { ALL_ITEMS } from '../lib/items';
import { contentSummary } from '../lib/dashboard';
import { subscribeContent } from '../lib/contentStore';
import type { CloudUser } from '../lib/cloud';
import type { WeaknessSummary } from '../lib/exam';
import { questionByQid } from '../lib/quiz';
import { dayLabel, getBestCombo, isDone, solvedQuiz } from '../lib/storage';
import type { ExamRecord, TutorialRecord, WeakTagId } from '../lib/types';
import ExamLogTab from './ExamLogTab';
import AiReviewBox from './AiReviewBox';
import OthersTab from './OthersTab';

interface StatsTabProps {
  onReset: () => void;
  /** 실전 모드 제출 기록 */
  examRecords: ExamRecord[];
  onSpeak: (text: string, rate: number) => void;
  onRemoveExam: (id: string) => void;
  onStartExam: () => void;
  /** 실전 기록에서 센 약점 태그 (많은 순) */
  weak: WeaknessSummary[];
  onPracticeWeak: (id: WeakTagId) => void;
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
  weak,
  onPracticeWeak,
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
  /* 콘텐츠가 늦게 도착하면 숫자를 다시 센다 (v3.3.0) */
  const [, setContentRev] = useState(0);
  useEffect(() => subscribeContent(() => setContentRev((n) => n + 1)), []);

  const doneCount = ALL_ITEMS.filter((it) => isDone(it.id)).length;
  const bestCombo = getBestCombo();
  const pctAll = Math.round((doneCount / ALL_ITEMS.length) * 100);
  const rank =
    pctAll >= 80
      ? 'IH 마스터 👑'
      : pctAll >= 55
        ? 'OPIc IH 근접 🔥'
        : pctAll >= 30
          ? '여행 프리패스 ✈️'
          : pctAll >= 10
            ? '말문 트임 💬'
            : '워밍업 🌱';

  const words = masteredList('word');
  const patterns = masteredList('pattern');
  /* v3.3.0 — 늘어난 콘텐츠·새 모드·내가 추가한 항목까지 기록 화면에 그대로 보인다 */
  const totals = contentSummary();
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
            className="card"
            style={{ background: 'linear-gradient(135deg,#3182F6 0%,#1B64DA 100%)', color: '#fff', border: 0 }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, marginBottom: 3 }}>현재 레벨 · {rank}</div>
            <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 8 }}>
              {doneCount}문장 마스터 · 목표 {ALL_ITEMS.length}문장 ({pctAll}%)
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.24)', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: pctAll + '%', background: '#fff', borderRadius: 99 }} />
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-val">
                {words.rows.length}/{WORDS.length}
              </div>
              <div className="stat-lbl">맞힌 단어</div>
            </div>
            <div className="stat-card">
              <div className="stat-val">
                {patterns.rows.length}/{PATTERNS.length}
              </div>
              <div className="stat-lbl">맞힌 문장 패턴</div>
            </div>
            <div className="stat-card">
              <div className="stat-val">{bestCombo}</div>
              <div className="stat-lbl">최고 콤보 ⚡</div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>지금 앱의 콘텐츠</h3>
            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-val">{totals.words}</div>
                <div className="stat-lbl">단어</div>
              </div>
              <div className="stat-card">
                <div className="stat-val">{totals.patterns}</div>
                <div className="stat-lbl">문장 패턴</div>
              </div>
              <div className="stat-card">
                <div className="stat-val">{totals.examQuestions}</div>
                <div className="stat-lbl">실전 질문</div>
              </div>
            </div>
            <ul className="mode-count-list">
              {totals.modes.map((mode) => (
                <li key={mode.id}>
                  <b>
                    {mode.icon} {mode.label}
                  </b>
                  <span>
                    튜토리얼 {mode.lessons} · 내 항목 {mode.mine}
                    {mode.shared ? ' · 공유 ' + mode.shared : ''}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mode-count-note">
              내가 추가한 항목 {totals.mine}개 · 공유 받은 항목 {totals.shared}개 · 튜토리얼 레슨 {totals.lessons}개
            </p>
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>자주 틀리는 약점</h3>
            {weak.length === 0 ? (
              <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                실전 모드에서 답변을 제출하면 틀린 유형이 여기에 쌓여요.
              </p>
            ) : (
              <>
                <p style={{ margin: '0 0 9px', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
                  실전 기록 {examRecords.length}건에서 걸린 유형이에요. 누르면 그 약점을 바로 연습해요.
                </p>
                <div className="weak-list">
                  {weak.slice(0, 4).map((tag) => (
                    <button key={tag.id} className="weak-tag" type="button" onClick={() => onPracticeWeak(tag.id)}>
                      <b>{tag.label}</b>
                      <span className="weak-count">{tag.count}회</span>
                      <i>{tag.hint}</i>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>모드별 실전 기록</h3>
            {examRecords.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                실전 모드에서 답변을 제출하면 모드별로 여기에 쌓여요.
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
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>
              맞힌 단어 <span className="master-count">{words.rows.length}개</span>
            </h3>
            {words.rows.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                단어 문제를 맞히면 여기에 날짜와 함께 쌓여요.
              </p>
            ) : (
              <ul className="master-list">
                {words.rows.slice(0, 12).map((row) => (
                  <li key={row.qid}>
                    <b>{row.term}</b>
                    <span>{row.gloss}</span>
                    <i>{row.day}</i>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>
              맞힌 문장 패턴 <span className="master-count">{patterns.rows.length}개</span>
            </h3>
            {patterns.rows.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                문장 패턴 문제를 맞히면 여기에 날짜와 함께 쌓여요.
              </p>
            ) : (
              <ul className="master-list">
                {patterns.rows.slice(0, 12).map((row) => (
                  <li key={row.qid}>
                    <b>{row.term}</b>
                    <span>{row.gloss}</span>
                    <i>{row.day}</i>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>상황별 마스터 진행률</h3>
            {SITUATIONS.map((c) => {
              const wDone = c.items.filter((it) => isDone(it.id)).length;
              const pct = Math.round((wDone / c.items.length) * 100);
              return (
                <div key={c.id} className="prog-row">
                  <div className="prog-head">
                    <span>{c.label}</span>
                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {wDone}/{c.items.length} ({pct}%)
                    </span>
                  </div>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width: pct + '%' }} />
                  </div>
                </div>
              );
            })}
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
            튜토리얼 5단계 실전에서 제출한 답변이에요. 질문 · 내 답변 · 모드/카테고리 · 날짜를 함께 보관해요.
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
    </section>
  );
}
