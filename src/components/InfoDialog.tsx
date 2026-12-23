import { useEffect, useRef, useState } from 'react';
import { IconClose } from './Icons';
import { ChangelogBody } from './ChangelogDialog';
import { INFO_DOCS, type InfoKind } from '../data/info';

export type InfoTab = InfoKind | 'changelog';

interface InfoDialogProps {
  /** 처음 열 문서 — 'changelog' 면 변경이력 탭으로 연다 */
  initial: InfoTab;
  onClose: () => void;
}

/** 탭 이름은 짧게 — 네 탭이 한 줄에 들어가야 한다. */
const TABS: InfoTab[] = ['about', 'guide', 'privacy', 'changelog'];

const TAB_LABELS: Record<InfoTab, string> = {
  about: INFO_DOCS.about.label,
  guide: INFO_DOCS.guide.label,
  privacy: INFO_DOCS.privacy.label,
  changelog: '변경이력',
};

/**
 * 서비스 소개·학습 방법·기록과 개인정보(·변경이력)를 탭으로 모아 앱 안에서 바로 보는 팝업.
 * 리치봉봉(couples_budget v1.19.98)의 InfoDialog 와 같은 모양 — 사이드 패널 바닥 `서비스 소개`가 연다.
 */
export default function InfoDialog({ initial, onClose }: InfoDialogProps) {
  const [kind, setKind] = useState<InfoTab>(initial);
  const doc = kind === 'changelog' ? null : INFO_DOCS[kind];
  const bodyRef = useRef<HTMLDivElement>(null);

  // 탭을 바꾸면 본문은 맨 위부터 보여 준다.
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [kind]);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dialog-wrap">
      <button className="backdrop" type="button" aria-label="닫기" onClick={onClose} />
      <div className="dialog info-dialog" role="dialog" aria-modal="true" aria-labelledby="infoTitle">
        <div className="invite-head">
          <h3 id="infoTitle">{doc ? doc.title : '변경이력'}</h3>
          <button className="icon-btn" type="button" aria-label="닫기" onClick={onClose}>
            <IconClose />
          </button>
        </div>

        <div className="info-tabs" role="tablist" aria-label="안내 문서">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={kind === tab}
              className={kind === tab ? 'info-tab is-on' : 'info-tab'}
              onClick={() => setKind(tab)}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>

        <div className="info-body" role="tabpanel" aria-label={doc ? doc.label : '변경이력'} ref={bodyRef}>
          {doc === null ? <ChangelogBody /> : null}
          {doc ? <p className="info-meta">{doc.meta}</p> : null}
          {doc?.sections.map((section, index) => (
            <section className="info-section" key={`${kind}-${index}`}>
              {section.heading ? <h4>{section.heading}</h4> : null}
              {section.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="dr-form-row info-actions">
          <button className="dr-save" type="button" onClick={onClose}>
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
