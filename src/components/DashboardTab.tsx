import { useEffect, useMemo, useState } from 'react';
import { contentSummary, dashboardSummary } from '../lib/dashboard';
import { getContentState, subscribeContent } from '../lib/contentStore';
import type { AppView } from '../lib/types';

interface DashboardTabProps {
  /** 메뉴별 진도 리스트 — 튜토리얼 학습 · 표현학습 · 실전 모드 */
  onQuickStart: (view: AppView) => void;
  /** ‘표현 복습 바로 시작 →’ */
  onStartReview: () => void;
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

const QUICK: { view: AppView; ico: string; title: string; sub: string }[] = [
  { view: 'course', ico: '🎓', title: '튜토리얼 학습', sub: '다이얼로그 → 연습 5문항' },
  { view: 'study', ico: '📖', title: '표현학습', sub: '단어·문장 패턴 4지선다' },
  { view: 'exam', ico: '🎤', title: '실전 모드', sub: '카테고리별 50문항' },
];

/** 오늘 날짜 — ‘12월 15일 화요일’ */
function todayLabel(): string {
  const d = new Date();
  return d.getMonth() + 1 + '월 ' + d.getDate() + '일 ' + WEEK[d.getDay()] + '요일';
}

/**
 *  대시보드 — 앱을 열면 처음 보이는 화면.
 * ① 오늘의 현황 & 연속 학습일 ② 장기기억 복습 알림
 * ③ 메뉴별 진도 리스트 (튜토리얼 학습 · 표현학습 · 실전 모드)
 * 토스 모던 톤으로, 390px 폭에서 스크롤 한 번에 다 보이도록 위에서부터 쌓는다.
 */
export default function DashboardTab({ onQuickStart, onStartReview }: DashboardTabProps) {
  /* 콘텐츠(단어·패턴·레슨)가 DB 에서 늦게 도착해도 숫자가 따라오게 (v3.3.0) */
  const [contentRev, setContentRev] = useState(0);
  useEffect(() => {
    setContentRev((n) => n + 1);
    const off = subscribeContent(() => setContentRev((n) => n + 1));
    return off;
  }, []);
  const summary = useMemo(() => dashboardSummary(), [contentRev]);
  const totals = useMemo(() => contentSummary(), [contentRev, getContentState().updatedAt]);
  const todayDone = summary.today.total > 0;
  /* 스픽 홈처럼 오늘의 목표(10문제) 진행바 — 오늘 푼 문제 수로 채운다 */
  const goalTarget = 10;
  const goalPct = Math.min(100, Math.round((summary.today.total / goalTarget) * 100));
  const lessonPct = summary.lessons.total ? Math.round((summary.lessons.done / summary.lessons.total) * 100) : 0;
  const quickProgress: Record<string, { pct: number; label: string }> = {
    course: { pct: lessonPct, label: `${summary.lessons.done}/${summary.lessons.total} 레슨` },
    study: {
      pct:
        summary.words.total + summary.patterns.total
          ? Math.round(((summary.words.done + summary.patterns.done) / (summary.words.total + summary.patterns.total)) * 100)
          : 0,
      label: `${summary.words.done + summary.patterns.done}/${summary.words.total + summary.patterns.total}`,
    },
    exam: { pct: 0, label: `답변 ${summary.examAnswers}개` },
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
            : '단어 5문제면 3분이면 돼요 — 아래 메뉴별 진도에서 바로 시작해 보세요.'}
        </p>
      </div>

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

      {/* ③ 메뉴별 진도 — 리스트 */}
      <div className="card dash-menu" aria-label="메뉴별 진도">
        <div className="dash-card-head">
          <h3 className="dash-card-title">메뉴별 진도</h3>
        </div>
        <div className="dash-menu-list">
          {QUICK.map((q) => (
            <button key={q.view} className="dash-menu-row" type="button" onClick={() => onQuickStart(q.view)}>
              <span className="dash-menu-ico" aria-hidden="true">
                {q.ico}
              </span>
              <span className="dash-menu-main">
                <span className="dash-menu-top">
                  <b>{q.title}</b>
                  <span className="dash-menu-num">
                    {quickProgress[q.view].label}
                    {q.view !== 'exam' ? <em>{quickProgress[q.view].pct}%</em> : null}
                  </span>
                </span>
                <i>{q.view === 'exam' ? `질문 ${totals.examQuestions}개 · ${q.sub}` : q.sub}</i>
                {q.view !== 'exam' ? (
                  <span className="dash-menu-bar" aria-hidden="true">
                    <span className="dash-menu-fill" style={{ width: quickProgress[q.view].pct + '%' }} />
                  </span>
                ) : null}
              </span>
              <span className="dash-menu-go" aria-hidden="true">
                ›
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

