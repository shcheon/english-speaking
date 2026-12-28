import { useEffect, useState } from 'react';
import {
  OPIC_SURVEY_QUESTIONS,
  loadOpicSurvey,
  saveOpicSurvey,
  type OpicSurveyAnswers,
} from '../lib/opicSurvey';
import { IconClose } from './Icons';

/**
 * OPIc 배경 설문 (v3.6.10) — 실제 시험 전 설문처럼 직업·거주·여가·취미·운동·여행을 고르면
 * 그 답에 맞는 상황과 질문이 우선 나온다.
 */
export default function OpicSurveyDialog({
  onClose,
  onSaved,
}: {
  onClose: () => void;
  onSaved: (answers: OpicSurveyAnswers) => void;
}) {
  const [answers, setAnswers] = useState<OpicSurveyAnswers>(() => loadOpicSurvey() || {});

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

  const answered = OPIC_SURVEY_QUESTIONS.every((q) => (answers[q.id] || []).length > 0);

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog song-dialog" role="dialog" aria-modal="true" aria-labelledby="opicSurveyTitle">
        <div className="invite-head">
          <h3 id="opicSurveyTitle">🎯 OPIc 배경 설문</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>
        <p className="song-sub">
          실제 시험처럼 설문에 답하면, 고른 유형에 맞는 상황과 질문이 먼저 나와요.
        </p>

        {OPIC_SURVEY_QUESTIONS.map((question) => (
          <div key={question.id} className="opic-survey-q">
            <p className="song-label">{question.title}</p>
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
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="song-actions">
          <button className="btn soft" type="button" onClick={onClose}>
            취소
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
            설문 저장하기
          </button>
        </div>
      </div>
    </div>
  );
}
