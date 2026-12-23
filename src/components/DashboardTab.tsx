import { useEffect, useMemo, useState } from 'react';
import * as cloud from '../lib/cloud';
import type { CloudUser, RemoteRow } from '../lib/cloud';
import { contentSummary, dashboardSummary } from '../lib/dashboard';
import { nextLesson } from '../lib/tutorialProgress';
import { loadDifficultyFilter } from '../lib/difficulty';
import { getContentState, subscribeContent } from '../lib/contentStore';
import type { ProgressStats } from '../lib/storage';
import type { AppView } from '../lib/types';

interface DashboardTabProps {
  /** 구글 로그인한 사람 (없으면 다른 사람 현황 대신 로그인 안내) */
  user: CloudUser | null;
  /** 빠른 시작 — 튜토리얼 학습 · 단어 · 문장 패턴 · 실전 모드 */
  onQuickStart: (view: AppView) => void;
  /** 다음 수업 바로가기 — 다음에 이어서 할 레슨의 다이얼로그로 (v3.6.0) */
  onStartNextLesson: () => void;
  /** ‘표현 복습 바로 시작 →’ */
  onStartReview: () => void;
  /** 상대방 현황 → 기록 → 다른 사람 기록 */
  onOpenOthers: () => void;
  onOpenSettings: () => void;
  onLogin: () => void;
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

const QUICK: { view: AppView; ico: string; title: string; sub: string }[] = [
  { view: 'course', ico: '🎓', title: '튜토리얼 학습', sub: '다이얼로그 → 연습 5문항' },
  { view: 'words', ico: '📖', title: '단어 퀴즈', sub: '빈출 어휘 4지선다' },
  { view: 'patterns', ico: '🧩', title: '문장 패턴', sub: '뜻·패턴·빈칸 3유형' },
  { view: 'exam', ico: '🎤', title: '실전 모드', sub: '카테고리별 50문항' },
];

/** 모든 사람의 stats 칸에서 숫자 하나를 안전하게 꺼낸다 */
const numOf = (row: RemoteRow, key: keyof ProgressStats): number => {
  const value = (row.stats ?? {})[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
};

const dayText = (value: unknown): string => {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  return '';
};

/** 오늘 날짜 — ‘12월 15일 화요일’ */
function todayLabel(): string {
  const d = new Date();
  return d.getMonth() + 1 + '월 ' + d.getDate() + '일 ' + WEEK[d.getDay()] + '요일';
}

/**
 *  대시보드 — 앱을 열면 처음 보이는 화면.
 * ① 오늘의 현황 & 연속 학습일 ② 장기기억 복습 알림
 * ③ 빠른 시작 4종 ④ 전체 진도 & 상대방 현황
 * 토스 모던 톤으로, 390px 폭에서 스크롤 한 번에 다 보이도록 위에서부터 쌓는다.
 */
export default function DashboardTab({
  user,
  onQuickStart,
  onStartNextLesson,
  onStartReview,
  onOpenOthers,
  onOpenSettings,
  onLogin,
}: DashboardTabProps) {
  /* 콘텐츠(단어·패턴·레슨)가 DB 에서 늦게 도착해도 숫자가 따라오게 (v3.3.0) */
  const [contentRev, setContentRev] = useState(0);
  useEffect(() => {
    setContentRev((n) => n + 1);
    const off = subscribeContent(() => setContentRev((n) => n + 1));
    return off;
  }, []);
  const summary = useMemo(() => dashboardSummary(), [contentRev]);
  const totals = useMemo(() => contentSummary(), [contentRev, getContentState().updatedAt]);
  const [others, setOthers] = useState<RemoteRow[] | null>(null);
  const [othersError, setOthersError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    if (!user) {
      setOthers(null);
      setOthersError(null);
      return () => {
        alive = false;
      };
    }
    setOthers(null);
    setOthersError(null);
    cloud
      .listOthers()
      .then((rows) => {
        if (alive) setOthers(rows);
      })
      .catch((failed) => {
        if (!alive) return;
        setOthers([]);
        setOthersError(failed instanceof Error ? failed.message : '다른 사람 기록을 불러오지 못했어요.');
      });
    return () => {
      alive = false;
    };
  }, [user]);

  const wordPct = summary.words.total ? Math.round((summary.words.done / summary.words.total) * 100) : 0;
  const patternPct = summary.patterns.total
    ? Math.round((summary.patterns.done / summary.patterns.total) * 100)
    : 0;
  const todayDone = summary.today.total > 0;
  /* 스픽 홈처럼 오늘의 목표(10문제) 진행바 — 오늘 푼 문제 수로 채운다 */
  const goalTarget = 10;
  const goalPct = Math.min(100, Math.round((summary.today.total / goalTarget) * 100));
  const lessonPct = summary.lessons.total ? Math.round((summary.lessons.done / summary.lessons.total) * 100) : 0;
  /** 다음에 이어서 할 레슨 — 아직 완료하지 않은 첫 레슨 (v3.6.0) */
  /* v3.6.1 — 튜토리얼에서 고른 난이도(eng_tut_level)를 따라 다음 수업을 고른다 */
  const next = useMemo(() => nextLesson(null, null, loadDifficultyFilter()), [contentRev, summary.lessons.done]);
  const quickProgress: Record<string, { pct: number; label: string }> = {
    course: { pct: lessonPct, label: `${summary.lessons.done}/${summary.lessons.total} 레슨` },
    words: { pct: wordPct, label: `${summary.words.done}/${summary.words.total}` },
    patterns: { pct: patternPct, label: `${summary.patterns.done}/${summary.patterns.total}` },
    exam: { pct: 0, label: `질문 ${totals.examQuestions}개` },
  };
  const dueText = summary.due.total
    ? '단어 ' +
      summary.due.words +
      ' · 패턴 ' +
      summary.due.patterns +
      (summary.due.oldestDays > 0 ? ' · 가장 오래된 건 ' + summary.due.oldestDays + '일 전' : ' · 오늘 다시 볼 차례예요')
    : '오늘 복습할 표현이 없어요 — 새 문제를 맞히면 여기에 쌓여요';

  return (
    <section id="tab-dashboard">
      {/* ① 오늘의 현황 & 연속 학습일 */}
      <div className="card dash-hero">
        <div className="dash-hero-top">
          <span className="dash-hero-date">{todayLabel()}</span>
          <span className={'dash-streak' + (summary.streak > 0 ? ' is-hot' : '')}>
            🔥 {summary.streak}일 연속
          </span>
        </div>
        <p className="dash-hero-title">
          {todayDone ? (
            <>
              오늘 <b>{summary.today.total}</b>문제 풀었어요
            </>
          ) : (
            '오늘은 아직 시작 전이에요'
          )}
        </p>
        <div className="dash-today">
          <span className="dash-chip">
            단어 <b>{summary.today.words}</b>
          </span>
          <span className="dash-chip">
            패턴 <b>{summary.today.patterns}</b>
          </span>
          <span className="dash-chip">
            튜토리얼 <b>{summary.today.tutorial}</b>
          </span>
          <span className="dash-chip">
            실전 <b>{summary.today.exam}</b>
          </span>
        </div>
        <div className="dash-goal" aria-label={`오늘의 목표 ${summary.today.total}/${goalTarget}`}>
          <div className="dash-goal-top">
            <span>오늘의 목표</span>
            <b>
              {summary.today.total}/{goalTarget}
            </b>
          </div>
          <div className="dash-goal-track">
            <span className="dash-goal-fill" style={{ width: goalPct + '%' }} />
          </div>
        </div>
        <p className="dash-hero-note">
          {todayDone
            ? '오늘 기록이 쌓였어요. 복습까지 하면 오늘 몫은 끝!'
            : '단어 5문제면 3분이면 돼요 — 아래 빠른 시작으로 바로 시작해 보세요.'}
        </p>
      </div>

      {/* ①-1 다음 수업 바로가기 — 스픽 홈의 블루 히어로 카드 (v3.6.0) */}
      {next ? (
        <button className="card speak-next" type="button" onClick={onStartNextLesson}>
          <span className="speak-next-kicker">다음 수업 바로가기</span>
          <b className="speak-next-title">{next.lesson.title}</b>
          <span className="speak-next-sub">
            {next.modeLabel} · {next.lesson.catLabel}
          </span>
          <span className="speak-next-go">시작하기 →</span>
        </button>
      ) : null}

      {/* ② 장기기억 복습 알림 */}
      <button className="card dash-review" type="button" onClick={onStartReview}>
        <span className="dash-review-row">
          <span className="dash-review-ico" aria-hidden="true">
            🧠
          </span>
          <span className="dash-review-main">
            <b className="dash-review-title">
              복습할 표현 <span>{summary.due.total}</span>개
            </b>
            <i className="dash-review-sub">{dueText}</i>
          </span>
        </span>
        <span className="dash-review-go">표현 복습 바로 시작 →</span>
      </button>

      {/* ③ 빠른 시작 4종 */}
      <div className="dash-quick" aria-label="빠른 시작">
        {QUICK.map((q) => (
          <button key={q.view} className="dash-q" type="button" onClick={() => onQuickStart(q.view)}>
            <span className="dash-q-ico" aria-hidden="true">
              {q.ico}
            </span>
            <b>{q.title}</b>
            <i>{q.sub}</i>
            <span className="dash-q-meta">
              <span className="dash-q-badge">{quickProgress[q.view].label}</span>
              {q.view !== 'exam' ? (
                <span className="dash-q-bar" aria-hidden="true">
                  <span className="dash-q-fill" style={{ width: quickProgress[q.view].pct + '%' }} />
                </span>
              ) : null}
            </span>
          </button>
        ))}
      </div>

      {/* ④ 전체 진도 */}
      <div className="card dash-prog">
        <div className="dash-card-head">
          <h3>전체 진도</h3>
          <span>레슨 {summary.lessons.done}/{summary.lessons.total} 완료</span>
        </div>

        <div className="dash-prog-row">
          <div className="dash-prog-top">
            <span>맞힌 단어</span>
            <span className="dash-prog-num">
              <b>{summary.words.done}</b>/{summary.words.total}
            </span>
          </div>
          <div className="dash-track">
            <span className="dash-fill" style={{ width: wordPct + '%' }} />
          </div>
        </div>

        <div className="dash-prog-row">
          <div className="dash-prog-top">
            <span>문장 패턴</span>
            <span className="dash-prog-num">
              <b>{summary.patterns.done}</b>/{summary.patterns.total}
            </span>
          </div>
          <div className="dash-track">
            <span className="dash-fill is-purple" style={{ width: patternPct + '%' }} />
          </div>
        </div>
      </div>

      {/* ④-1 학습 콘텐츠 총 개수 — 늘어난 단어·패턴·모드·실전 질문을 한눈에 (v3.3.0) */}
      <div className="card dash-prog dash-content">
        <div className="dash-card-head">
          <h3>학습 콘텐츠</h3>
          <span>지금 앱에 있는 것</span>
        </div>
        <div className="dash-total-grid">
          <span>
            단어 <b>{totals.words}</b>
          </span>
          <span>
            패턴 <b>{totals.patterns}</b>
          </span>
          <span>
            튜토리얼 <b>{totals.lessons}</b>
          </span>
          <span>
            실전 질문 <b>{totals.examQuestions}</b>
          </span>
        </div>
        <p className="dash-content-modes">
          {totals.modes.map((mode) => (
            <span key={mode.id} className={mode.mine + mode.shared > 0 ? 'dash-mode-chip is-mine' : 'dash-mode-chip'}>
              {mode.icon} {mode.label} {mode.lessons + mode.mine + mode.shared}
            </span>
          ))}
        </p>
        <p className="dash-content-note">
          내가 추가한 항목 {totals.mine}개 · 공유 받은 항목 {totals.shared}개
        </p>
      </div>

      {/* ④-2 상대방 현황 */}
      {user ? (
        <button className="card dash-friends" type="button" onClick={onOpenOthers}>
          <span className="dash-card-head">
            <b className="dash-card-title">함께 배우는 사람</b>
            <span>기록 → 다른 사람 기록 →</span>
          </span>

          {others === null ? (
            <span className="dash-friend-note">다른 사람 기록을 불러오는 중…</span>
          ) : others.length === 0 ? (
            <span className="dash-friend-note">
              아직 기록을 공유한 사람이 없어요. 내 기록은 기록 → 요약에서 공유를 켤 수 있어요.
            </span>
          ) : (
            <span className="dash-friend-list">
              {others.slice(0, 2).map((row) => {
                const day = dayText((row.stats ?? {}).lastStudyDay) || dayText(row.updated_at);
                const latest = latestAnswer(row);
                return (
                  <span className="dash-friend" key={row.user_id}>
                    <span className="dash-friend-av" aria-hidden="true">
                      {row.avatar_url ? (
                        <img src={row.avatar_url} alt="" referrerPolicy="no-referrer" />
                      ) : (
                        (row.display_name || row.email || '?').slice(0, 1).toUpperCase()
                      )}
                    </span>
                    <span className="dash-friend-main">
                      <span className="dash-friend-name">
                        {row.display_name || '이름 없음'}
                        {numOf(row, 'streak') > 0 ? (
                          <em>🔥 {numOf(row, 'streak')}일</em>
                        ) : null}
                      </span>
                      <span className="dash-friend-sub">
                        단어 {numOf(row, 'words')} · 패턴 {numOf(row, 'patterns')} · 실전 {numOf(row, 'exam')}
                        {day ? ' · 최근 ' + day : ''}
                      </span>
                      {latest ? <span className="dash-friend-latest">{latest}</span> : null}
                    </span>
                  </span>
                );
              })}
            </span>
          )}
          {othersError ? <span className="dash-friend-err">{othersError}</span> : null}
        </button>
      ) : (
        <div className="card dash-friends dash-guest">
          <div className="dash-card-head">
            <h3 className="dash-card-title">함께 배우는 사람</h3>
            <span>👥</span>
          </div>
          <p className="dash-guest-note">⚙️ 설정에서 구글 로그인하면 다른 사람 진도도 같이 볼 수 있어요</p>
          <div className="dash-guest-acts">
            <button className="btn primary" type="button" onClick={onLogin}>
              Google로 로그인
            </button>
            <button className="btn soft" type="button" onClick={onOpenSettings}>
              ⚙️ 설정
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

/** 다른 사람이 공유한 최근 답변 한 줄 — 없으면 빈 문자열 */
function latestAnswer(row: RemoteRow): string {
  const progress = (row.progress ?? {}) as Record<string, unknown>;
  const pick = (key: string): string => {
    const list = progress[key];
    if (!Array.isArray(list)) return '';
    const first = list[0] as Record<string, unknown> | undefined;
    if (!first) return '';
    const q = typeof first.qEn === 'string' ? first.qEn.trim() : '';
    return q ? q.replace(/\s+/g, ' ').slice(0, 60) : '';
  };
  return pick('eng_tutorial_log') || pick('eng_exam_log');
}
