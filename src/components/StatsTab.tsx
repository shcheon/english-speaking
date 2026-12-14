import { useState } from 'react';
import { SITUATIONS } from '../data/situations';
import { ALL_ITEMS, generatorTotal } from '../lib/generator';
import type { WeaknessSummary } from '../lib/exam';
import { getBestCombo, isDone } from '../lib/storage';
import type { WeakTagId } from '../lib/types';

interface StatsTabProps {
  onReset: () => void;
  /** 실전 기록에 쌓인 제출 건수 */
  examCount: number;
  onOpenExamLog: () => void;
  /** 실전 기록에서 센 약점 태그 (많은 순) */
  weak: WeaknessSummary[];
  onPracticeWeak: (id: WeakTagId) => void;
}

/** 내 기록 — 레벨, 마스터 문장·표현, 최고 콤보, 상황별 진행률, 기록 초기화 */
export default function StatsTab({ onReset, examCount, onOpenExamLog, weak, onPracticeWeak }: StatsTabProps) {
  const [confirmReset, setConfirmReset] = useState(false);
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

  return (
    <section id="tab-stats">
      <div
        className="card"
        style={{ background: 'linear-gradient(135deg,#3182F6 0%,#1B64DA 100%)', color: '#fff', border: 0 }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85, marginBottom: 3 }}>현재 레벨 · {rank}</div>
        <div style={{ fontSize: 19, fontWeight: 800, marginBottom: 8 }}>
          {doneCount}문장 · {doneCount}개 핵심 표현 마스터 · 목표 {ALL_ITEMS.length}문장 ({pctAll}%)
        </div>
        <div style={{ height: 8, background: 'rgba(255,255,255,0.24)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: pctAll + '%', background: '#fff', borderRadius: 99 }} />
        </div>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <strong style={{ fontSize: 14 }}>실전 기록 {examCount}건</strong>
          <p style={{ margin: '3px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
            제출한 답변과 ① 잘한 점 ② 아쉬운 점 ③ 보완점을 다시 볼 수 있어요.
          </p>
        </div>
        <button className="btn soft" style={{ flexShrink: 0 }} onClick={onOpenExamLog}>
          보기
        </button>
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
              실전 기록 {examCount}건에서 걸린 유형이에요. 누르면 그 약점을 바로 연습해요.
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

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-val">
            {doneCount}/{ALL_ITEMS.length}
          </div>
          <div className="stat-lbl">마스터 문장</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{doneCount}개</div>
          <div className="stat-lbl">마스터 표현</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{bestCombo}</div>
          <div className="stat-lbl">최고 콤보 ⚡</div>
        </div>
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
        <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.45 }}>
          ✨ 새 문제 생성으로는 {generatorTotal().toLocaleString()}가지 조합의 문제가 나와요. 생성 문제는 마스터 숫자에 포함되지 않아요.
        </p>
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
    </section>
  );
}
