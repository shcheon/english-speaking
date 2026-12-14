import { useEffect, useState } from 'react';
import { IconClose } from './Icons';
import { INFO_DOCS, type InfoKind } from '../data/info';

interface InfoDialogProps {
  /** 처음 열 문서 */
  initial: InfoKind;
  onClose: () => void;
}

const TABS: InfoKind[] = ['about', 'guide', 'privacy'];

/** 앱 소개·학습 방법·기록과 개인정보를 앱 안에서 바로 보는 팝업. */
export default function InfoDialog({ initial, onClose }: InfoDialogProps) {
  const [kind, setKind] = useState<InfoKind>(initial);
  const doc = INFO_DOCS[kind];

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
          <h3 id="infoTitle">{doc.title}</h3>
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
              {INFO_DOCS[tab].label}
            </button>
          ))}
        </div>

        <div className="info-body" role="tabpanel" aria-label={doc.label}>
          <p className="info-meta">{doc.meta}</p>
          {doc.sections.map((section, index) => (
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
