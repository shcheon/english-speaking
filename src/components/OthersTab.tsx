import { useCallback, useEffect, useState } from 'react';
import * as cloud from '../lib/cloud';
import type { CloudUser, RemoteRow } from '../lib/cloud';
import { lessonLevel } from '../lib/lessonLevel';
import type { ProgressStats } from '../lib/storage';

interface OthersTabProps {
  user: CloudUser | null;
  onLogin: () => void;
  /** 계정 서버가 남긴 안내 (표가 없을 때 등) */
  cloudNote: string | null;
}

/** progress(jsonb) 안에서 안전하게 배열을 꺼낸다 */
function listOf(row: RemoteRow, key: string): Record<string, unknown>[] {
  const progress = (row.progress ?? {}) as Record<string, unknown>;
  const value = progress[key];
  return Array.isArray(value) ? (value.filter((x) => x && typeof x === 'object') as Record<string, unknown>[]) : [];
}

function stat(row: RemoteRow): Partial<ProgressStats> {
  return (row.stats ?? {}) as Partial<ProgressStats>;
}

function num(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

/**
 * 그 사람이 마친 튜토리얼 레슨 수 (v3.5.3).
 * stats.tutDone 이 있으면 그 값을, 없으면(옛 행) progress.eng_tut_done 목록을 센다.
 */
function lessonDoneOf(row: RemoteRow, s: Partial<ProgressStats>): number {
  if (typeof s.tutDone === 'number') return num(s.tutDone);
  const progress = (row.progress ?? {}) as Record<string, unknown>;
  const list = progress['eng_tut_done'];
  return Array.isArray(list) ? list.filter((id) => typeof id === 'string' && id).length : 0;
}

/** 레벨 — 옛 행(레슨 전체 수가 없음)만 저장된 레벨 이름을 그대로 쓴다 */
function levelOfRow(row: RemoteRow, s: Partial<ProgressStats>): string {
  const total = num(s.tutTotal);
  if (total > 0) return lessonLevel(lessonDoneOf(row, s), total).name;
  return typeof s.level === 'string' && s.level ? s.level : '워밍업 🌱';
}

function text(value: unknown, limit = 160): string {
  const out = typeof value === 'string' ? value.trim() : '';
  return out.length > limit ? out.slice(0, limit) + '…' : out;
}

function dayText(value: unknown): string {
  if (!value) return '기록 전';
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) return value.slice(0, 10);
  if (typeof value === 'number') {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
  }
  return '기록 전';
}

/**
 * 기록 → 👥 다른 사람 기록.
 * 로그인한 사람이 공유(share_enabled)를 켜 둔 다른 사람들의 학습 요약을 보여 주고,
 * 한 사람을 누르면 학습 요약과 최근 답변까지 펼친다.
 */
export default function OthersTab({ user, onLogin, cloudNote }: OthersTabProps) {
  const [rows, setRows] = useState<RemoteRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setRows(null);
    try {
      setRows(await cloud.listOthers());
    } catch (failed) {
      setError(failed instanceof Error ? failed.message : '다른 사람 기록을 불러오지 못했어요.');
      setRows([]);
    }
  }, []);

  useEffect(() => {
    if (!user) {
      setRows(null);
      return;
    }
    void load();
  }, [load, user?.id, user]);

  if (!user) {
    return (
      <div className="card others-guest">
        <h3 className="others-h">👥 다른 사람 기록</h3>
        <p className="others-sub">
          구글 로그인 후 다른 사람의 기록을 볼 수 있어요. 로그인하면 내 진도도 계정에 저장돼 기기를 바꿔도 이어집니다.
        </p>
        <button className="btn primary full" type="button" onClick={onLogin}>
          Google로 로그인
        </button>
        {cloudNote ? <p className="others-err">{cloudNote}</p> : null}
      </div>
    );
  }

  if (rows === null) {
    return (
      <div className="card others-guest">
        <p className="others-sub">다른 사람의 기록을 불러오는 중…</p>
      </div>
    );
  }

  return (
    <>
      <div className="card others-head">
        <h3 className="others-h">👥 다른 사람 기록</h3>
        <p className="others-sub">
          기록 공유를 켜 둔 사람들의 학습 요약이에요. 이름을 누르면 최근 답변까지 볼 수 있어요.
        </p>
        <button className="btn soft others-reload" type="button" onClick={() => void load()}>
          ↻ 새로고침
        </button>
      </div>

      {error ? <p className="others-err card">{error}</p> : null}

      {rows.length === 0 ? (
        <div className="card">
          <p className="others-sub" style={{ margin: 0 }}>
            아직 기록을 공유한 사람이 없어요. 내 기록은 기록 → 요약의 ‘내 기록 공유’에서 켜고 끌 수 있어요.
          </p>
        </div>
      ) : (
        <ul className="others-list">
          {rows.map((row) => {
            const s = stat(row);
            const open = openId === row.user_id;
            const initials = (row.display_name || row.email || '?').slice(0, 1).toUpperCase();
            const tutorial = listOf(row, 'eng_tutorial_log').slice(0, 3);
            const exam = listOf(row, 'eng_exam_log').slice(0, 3);
            return (
              <li key={row.user_id} className={'others-item' + (open ? ' is-open' : '')}>
                <button
                  className="others-row"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : row.user_id)}
                >
                  <span className="others-av" aria-hidden="true">
                    {row.avatar_url ? <img src={row.avatar_url} alt="" referrerPolicy="no-referrer" /> : initials}
                  </span>
                  <span className="others-main">
                    <span className="others-name">{row.display_name || '이름 없음'}</span>
                    <span className="others-mail">{row.email || ''}</span>
                    <span className="others-stats">
                      단어 {num(s.words)} · 패턴 {num(s.patterns)} · 튜토리얼 {num(s.tutorial)} · 실전 {num(s.exam)}
                    </span>
                    <span className="others-day">
                      최근 학습 {s.lastStudyDay ? s.lastStudyDay : dayText(row.updated_at)}
                      {num(s.streak) > 0 ? ` · 🔥 ${num(s.streak)}일 연속` : ''}
                    </span>
                  </span>
                  <span className="others-chev" aria-hidden="true">
                    {open ? '▲' : '▼'}
                  </span>
                </button>

                {open ? (
                  <div className="others-detail">
                    <div className="others-sum">
                      <div>
                        <b>{lessonDoneOf(row, s)}</b>
                        <i>{num(s.tutTotal) ? '완료 레슨 / ' + num(s.tutTotal) : '완료 레슨'}</i>
                      </div>
                      <div>
                        <b>{num(s.words)}</b>
                        <i>맞힌 단어 / {num(s.wordsTotal)}</i>
                      </div>
                      <div>
                        <b>{num(s.patterns)}</b>
                        <i>맞힌 패턴 / {num(s.patternsTotal)}</i>
                      </div>
                      <div>
                        <b>{num(s.streak)}일</b>
                        <i>연속 학습</i>
                      </div>
                    </div>
                    <p className="others-level">현재 레벨 · {levelOfRow(row, s)}</p>

                    {tutorial.length === 0 && exam.length === 0 ? (
                      <p className="others-sub" style={{ margin: '8px 0 0' }}>
                        아직 공개된 최근 답변이 없어요.
                      </p>
                    ) : null}

                    {tutorial.length > 0 ? (
                      <div className="others-answers">
                        <p className="others-answers-h">최근 튜토리얼 답변</p>
                        <ul>
                          {tutorial.map((item, i) => (
                            <li key={String(item.id ?? i)}>
                              <p className="oa-q">{text(item.qEn, 90)}</p>
                              <p className="oa-a">{text(item.answer, 140)}</p>
                              <p className="oa-meta">
                                {text(item.modeLabel, 20)} · {text(item.catLabel, 20)} · {dayText(item.at)}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {exam.length > 0 ? (
                      <div className="others-answers">
                        <p className="others-answers-h">최근 실전 답변</p>
                        <ul>
                          {exam.map((item, i) => (
                            <li key={String(item.id ?? i)}>
                              <p className="oa-q">{text(item.qEn, 90)}</p>
                              <p className="oa-a">{text(item.answer, 140)}</p>
                              <p className="oa-meta">
                                {text(item.catLabel, 20)} · {dayText(item.at)}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
