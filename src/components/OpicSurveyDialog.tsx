import { useEffect, useState } from 'react';
import {
  OPIC_DIFFICULTY_LEVELS,
  OPIC_SURVEY_QUESTIONS,
  loadOpicSurvey,
  saveOpicSurvey,
  type OpicSurveyAnswers,
} from '../lib/opicSurvey';
import { IconClose } from './Icons';

const LANG_KEY = 'es_opic_survey_lang';

/**
 * OPIc 배경 설문 (v3.6.10) — 실제 시험 전 설문처럼 직업·거주·여가·취미·운동·여행을 고르면
 * 그 답에 맞는 상황과 질문이 우선 나온다. 한글/영문 전환 (v3.6.14).
 */
export default function OpicSurveyDialog({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: (answers: OpicSurveyAnswers) => void;
}) {
  const [answers, setAnswers] = useState<OpicSurveyAnswers>(() => loadOpicSurvey() || {});
  const [lang, setLang] = useState<'ko' | 'en'>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ko';
    } catch {
      return 'ko';
    }
  });
  const en = lang === 'en';

  const switchLang = (next: 'ko' | 'en') => {
    setLang(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* 저장 실패해도 전환은 된다 */
    }
  };

  useEffect(() => {
    document.body.classList.add('is-locked');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const toggle = (questionId: string, optionId: string, multi: boolean) => {
    setAnswers((prev) => {
      const picked = prev[questionId] || [];
      if (!multi) return { ...prev, [questionId]: [optionId] };
      return {
        ...prev,
        [questionId]: picked.indexOf(optionId) >= 0 ? picked.filter((id) => id !== optionId) : [...picked, optionId],
      };
    });
  };

  const part4Count = OPIC_SURVEY_QUESTIONS.filter((q) => q.part === 4).reduce(
    (sum, q) => sum + (answers[q.id] || []).length,
    0,
  );
  const answered =
    OPIC_SURVEY_QUESTIONS.every((q) => (answers[q.id] || []).length >= q.min) &&
    part4Count >= 12 &&
    (answers.difficulty || []).length > 0;

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label={en ? 'Close' : '닫기'} onClick={onClose} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="opicSurveyTitle">
        <div className="invite-head">
          <h3 id="opicSurveyTitle">🎯 {en ? 'OPIc Background Survey' : 'OPIc 배경 설문'}</h3>
          <button className="icon-btn" type="button" aria-label={en ? 'Close' : '닫기'} onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <div className="opic-survey-lang" role="group" aria-label={en ? 'Survey language' : '설문 언어'}>
          <button
            type="button"
            className={'course-pick' + (!en ? ' is-on' : '')}
            aria-pressed={!en}
            onClick={() => switchLang('ko')}
          >
            한글
          </button>
          <button
            type="button"
            className={'course-pick' + (en ? ' is-on' : '')}
            aria-pressed={en}
            onClick={() => switchLang('en')}
          >
            English
          </button>
        </div>
        <p className="song-sub">
          {en
            ? 'Answer the survey like the real test, and topics and questions that match your answers will come first.'
            : '실제 시험처럼 설문에 답하면, 고른 유형에 맞는 상황과 질문이 먼저 나와요.'}
        </p>

        {OPIC_SURVEY_QUESTIONS.map((question, qi) => (
          <div key={question.id} className="opic-survey-q">
            {qi === 0 || OPIC_SURVEY_QUESTIONS[qi - 1].part !== question.part ? (
              <p className="song-label opic-survey-part">
                Part {question.part} of 4
                {question.part === 4
                  ? en
                    ? ` — Select 12 or more items in total below (${part4Count}/12)`
                    : ` — 아래 설문에서 총 12개 이상의 항목을 선택하십시오 (${part4Count}/12)`
                  : ''}
              </p>
            ) : null}
            <p className="song-label">{en ? question.titleEn : question.title}</p>
            <div className="opic-survey-opts">
              {question.options.map((option) => {
                const on = (answers[question.id] || []).indexOf(option.id) >= 0;
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={'course-pick' + (on ? ' is-on' : '')}
                    aria-pressed={on}
                    onClick={() => toggle(question.id, option.id, question.multi)}
                  >
                    {en ? option.labelEn : option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="opic-survey-q">
          <p className="song-label opic-survey-part">{en ? 'Self Assessment — Difficulty' : '난이도 선택 (자가 평가)'}</p>
          <p className="song-sub">
            {en
              ? 'Choose the level that best describes your speaking ability.'
              : '자신의 말하기 수준에 가장 맞는 단계를 선택하십시오.'}
          </p>
          {OPIC_DIFFICULTY_LEVELS.map((item) => {
            const on = (answers.difficulty || [])[0] === String(item.level);
            return (
              <button
                key={item.level}
                type="button"
                className={'opic-level' + (on ? ' is-on' : '')}
                aria-pressed={on}
                onClick={() => setAnswers((prev) => ({ ...prev, difficulty: [String(item.level)] }))}
              >
                <b>{item.level}</b>
                <span>{en ? item.labelEn : item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose}>
            {en ? 'Cancel' : '취소'}
          </button>
          <button
            className="btn primary"
            type="button"
            disabled={!answered}
            onClick={() => {
              saveOpicSurvey(answers);
              onSaved(answers);
              onClose();
            }}
          >
            {en ? 'Save survey' : '설문 저장하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
