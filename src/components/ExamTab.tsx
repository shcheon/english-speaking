import { useEffect, useRef, useState } from 'react';
import type { CourseTrack } from '../data/course';
import type { ExamFeedback, LessonItem, SituationCategory } from '../lib/types';

interface ExamTabProps {
  /** 이 트랙에서 고를 수 있는 상황·유형 묶음 */
  cats: SituationCategory[];
  track: CourseTrack;
  onSetTrack: (track: CourseTrack) => void;
  cat: SituationCategory;
  item: LessonItem;
  /** 상황 목록에서 고른 질문이 아니라 복습장에서 가져온 문장 */
  custom?: boolean;
  /** 지금 상황에서 몇 번째 질문인지 (1부터) */
  index: number;
  answer: string;
  submitted: boolean;
  feedback: ExamFeedback | null;
  onSelectCat: (catId: string) => void;
  /** 같은 상황에서 다른 질문 받기 */
  onAnother: () => void;
  onSpeak: (text: string, rate: number) => void;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
  /** 다시 쓰기 — 결과를 접고 입력칸으로 돌아간다 */
  onRetry: () => void;
  onNext: () => void;
  /** 복습장에 담기(별표) — 별표한 문장은 복습장에서 다시 연습한다 */
  starred: boolean;
  onToggleStar: () => void;
  /** 음성 입력·타이머 안내를 토스트로 알린다 */
  onNotice: (text: string) => void;
}

/** 음성 입력 — 사파리 등 SpeechRecognition 이 있는 브라우저에서만 */
type SpeechRec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

function speechClass(): (new () => SpeechRec) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

/**
 * 실전 모드 — 상황을 고르면 질문이 하나 나오고, 답변을 적어 제출하면
 * ① 잘한 점 ② 아쉬운 점 ③ 보완점 세 묶음과 모범 답변을 보여 준다.
 * 집중을 위해 모범 답변 훈련·단어 퍼즐 같은 학습 도구는 이 화면에 두지 않는다.
 */
export default function ExamTab({
  cats,
  track,
  onSetTrack,
  cat,
  item,
  custom = false,
  index,
  answer,
  submitted,
  feedback,
  onSelectCat,
  onAnother,
  onSpeak,
  onAnswerChange,
  onSubmit,
  onRetry,
  onNext,
  starred,
  onToggleStar,
  onNotice,
}: ExamTabProps) {
  const Mic = speechClass();
  const [listening, setListening] = useState(false);
  /** 0 = 끔, 45 · 60 = 제한 시간(초) */
  const [limit, setLimit] = useState(0);
  const [remain, setRemain] = useState(0);
  const recRef = useRef<SpeechRec | null>(null);
  const warnedRef = useRef(false);

  const stopMic = () => {
    try {
      recRef.current?.stop();
    } catch {
      /* 이미 끝난 인식은 그냥 둔다 */
    }
    recRef.current = null;
    setListening(false);
  };

  useEffect(() => () => stopMic(), []);

  /* 문항이 바뀌면 인식을 멈추고 타이머를 새로 건다 */
  useEffect(() => {
    stopMic();
    warnedRef.current = false;
    setRemain(limit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, limit]);

  /* 제한 시간이 있으면 1초씩 줄인다 — 0이 되면 한 번만 알리고 멈춘다 */
  useEffect(() => {
    if (!limit || submitted) return;
    if (remain <= 0) {
      if (!warnedRef.current) {
        warnedRef.current = true;
        onNotice('시간이 다 됐어요. 그래도 답변은 그대로 제출할 수 있어요.');
      }
      return;
    }
    const t = window.setTimeout(() => setRemain((r) => Math.max(0, r - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [limit, remain, submitted, onNotice]);

  useEffect(() => {
    if (submitted) stopMic();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  const cycleTimer = () => {
    const next = limit === 0 ? 45 : limit === 45 ? 60 : 0;
    setLimit(next);
    setRemain(next);
    warnedRef.current = false;
  };

  const toggleMic = () => {
    if (!Mic) return;
    if (listening) {
      stopMic();
      return;
    }
    const rec = new Mic();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    const base = answer.trim();
    rec.onresult = (event) => {
      let said = '';
      for (let i = 0; i < event.results.length; i += 1) {
        said += ' ' + event.results[i][0].transcript;
      }
      const merged = (base ? base + ' ' : '') + said.trim();
      onAnswerChange(merged.replace(/\s+/g, ' ').trim());
    };
    rec.onerror = (event) => {
      setListening(false);
      onNotice(
        event && event.error === 'not-allowed'
          ? '마이크 권한이 필요해요. 주소창 옆 마이크를 허용해 주세요.'
          : '음성 입력을 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요.',
      );
    };
    rec.onend = () => setListening(false);
    try {
      rec.start();
      recRef.current = rec;
      setListening(true);
      onNotice('듣고 있어요. 영어로 말해 보세요.');
    } catch {
      onNotice('음성 입력을 시작하지 못했어요.');
    }
  };

  return (
    <section id="tab-exam">
      <div className="track-row" role="group" aria-label="문제 트랙">
        <button
          type="button"
          className={'track-chip' + (track === 'daily' ? ' is-on' : '')}
          onClick={() => onSetTrack('daily')}
        >
          일상·여행
        </button>
        <button
          type="button"
          className={'track-chip' + (track === 'opic' ? ' is-on' : '')}
          onClick={() => onSetTrack('opic')}
        >
          OPIc 시험
        </button>
      </div>

      <div className="strip" style={{ marginBottom: 9 }}>
        {cats.map((c) => (
          <button key={c.id} className={'chip' + (c.id === cat.id ? ' active' : '')} onClick={() => onSelectCat(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="card exam-card">
        <div className="exam-top">
          <span className="type-badge">실전 · {item.catLabel}</span>
          <button className="btn" style={{ padding: '5px 10px', fontSize: 11.5 }} onClick={onAnother}>
            다른 질문
          </button>
        </div>

        <p className="exam-q">{item.qEn}</p>
        <div className="exam-listen">
          <button className="btn purple" style={{ flex: 1 }} onClick={() => onSpeak(item.qEn, 1)}>
            🔊 질문 듣기
          </button>
          <button className="btn" style={{ padding: '8px 12px' }} onClick={() => onSpeak(item.qEn, 0.8)}>
            🐢 0.8x
          </button>
        </div>

        <textarea
          className="answer-box exam-answer"
          value={answer}
          onChange={(e) => onAnswerChange(e.target.value)}
          placeholder="듣고 바로 영어로 답해 보세요. 제출하면 세 가지로 나눠 채점해 드려요."
          aria-label="실전 답변"
        />

        <div className="answer-tools">
          {Mic ? (
            <button
              className={'mic-btn' + (listening ? ' is-on' : '')}
              type="button"
              aria-pressed={listening}
              onClick={toggleMic}
            >
              {listening ? '● 듣는 중 · 멈추기' : '🎙 말해서 적기'}
            </button>
          ) : (
            <span className="mic-note">🎙 음성 입력은 웹(사파리)에서</span>
          )}
          <button className={'timer-chip' + (limit ? ' is-on' : '')} type="button" onClick={cycleTimer}>
            {limit ? `⏱ ${remain}초 / ${limit}초` : '⏱ 타이머 끔'}
          </button>
        </div>

        <button className="btn primary full" onClick={onSubmit} disabled={submitted}>
          {submitted ? '제출 완료 ✓' : '답변 제출'}
        </button>

        {submitted && feedback ? (
          <div className="exam-result">
            <div className="exam-model">
              <div className="exam-model-head">
                <strong>모범 답변과 비교</strong>
                <button className="btn soft" style={{ padding: '5px 9px', fontSize: 11.5 }} onClick={() => onSpeak(item.en, 1)}>
                  🔊
                </button>
              </div>
              <p className="exam-model-en">{item.en}</p>
              <p className="exam-model-ko">{item.ko}</p>
            </div>

            <section className="fb-group good" aria-label="잘한 점">
              <h4>
                <span className="fb-num">①</span> 잘한 점
              </h4>
              <ul>
                {feedback.good.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <section className="fb-group weak" aria-label="아쉬운 점">
              <h4>
                <span className="fb-num">②</span> 아쉬운 점
              </h4>
              <ul>
                {(feedback.weak.length ? feedback.weak : ['눈에 띄는 아쉬운 점은 없어요.']).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <section className="fb-group fix" aria-label="보완점">
              <h4>
                <span className="fb-num">③</span> 보완점
              </h4>
              <ul>
                {feedback.fix.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <div className="exam-result-meta">
              {feedback.wordCount}단어 · 오류 {feedback.errorCount} · 주의 {feedback.warnCount} · 기록에 저장했어요
            </div>

            <div className="exam-save">
              <button className={starred ? 'btn soft is-on' : 'btn soft'} type="button" onClick={onToggleStar}>
                {starred ? '★ 복습장에 담김' : '☆ 복습장에 담기'}
              </button>
              <span className="exam-save-note">✓ 이 문장은 마스터로 기록됐어요</span>
            </div>

            <div className="exam-actions">
              <button className="btn" onClick={onRetry}>
                다시 쓰기
              </button>
              <button className="btn primary" onClick={onNext}>
                다음 질문 ›
              </button>
            </div>

            <a
              className="btn soft full"
              style={{ marginTop: 8 }}
              href="prompt:영어스피킹 실전 모드에서 방금 제출한 답변을 더 자연스럽게 다듬어 줘"
            >
              ✨ 피클 정밀 첨삭
            </a>
          </div>
        ) : (
          <p className="exam-hint">
            {custom
              ? '복습장에서 가져온 문장이에요 · 제출한 답변과 피드백은 사이드 메뉴(☰) → 실전 기록에 쌓여요.'
              : `질문 ${index}/${cat.items.length} · 제출한 답변과 피드백은 사이드 메뉴(☰) → 실전 기록에 쌓여요.`}
          </p>
        )}
      </div>
    </section>
  );
}
