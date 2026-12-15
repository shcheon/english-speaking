import type { AiReview } from '../lib/types';

interface AiReviewBoxProps {
  review: AiReview;
  /** 수정 문장을 소리 내어 듣기 (없으면 듣기 버튼을 달지 않는다) */
  onSpeak?: (text: string) => void;
}

/**
 * ✨ AI(제미나이) 검토 결과 — 실전 화면과 기록이 같은 모양을 쓴다 (v3.4.0).
 * 답을 **제출한 것만으로는** 이 상자가 나오지 않는다. `✨ AI에게 검토 받기`를 눌러
 * 실제로 검토를 받았을 때만 그 아래에 붙는다.
 */
export default function AiReviewBox({ review, onSpeak }: AiReviewBoxProps) {
  return (
    <div className="ai-review" data-ai-review="1">
      <div className="ai-review-head">
        <b>✨ AI 검토</b>
        <span className="ai-review-model">{review.model}</span>
      </div>

      <section className="fb-group good" aria-label="잘한 점">
        <h4>
          <span className="fb-num">①</span> 잘한 점
        </h4>
        <ul>
          {(review.good.length ? review.good : ['아직 짚어 줄 만한 잘한 점을 찾지 못했어요.']).map((line, i) => (
            <li key={'good' + i}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="fb-group weak" aria-label="못한 점">
        <h4>
          <span className="fb-num">②</span> 못한 점
        </h4>
        <ul>
          {(review.weak.length ? review.weak : ['눈에 띄는 못한 점은 없어요.']).map((line, i) => (
            <li key={'weak' + i}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="fb-group fix" aria-label="보완점">
        <h4>
          <span className="fb-num">③</span> 보완점
        </h4>
        <ul>
          {(review.fix.length ? review.fix : ['지금 답을 소리 내어 한 번 더 읽어 보세요.']).map((line, i) => (
            <li key={'fix' + i}>{line}</li>
          ))}
        </ul>
      </section>

      {review.corrected ? (
        <div className="ai-corrected">
          <div className="ai-corrected-head">
            <strong>자연스러운 수정 문장</strong>
            {onSpeak ? (
              <button className="btn soft" type="button" style={{ padding: '5px 9px', fontSize: 11.5 }} onClick={() => onSpeak(review.corrected)}>
                🔊
              </button>
            ) : null}
          </div>
          <p className="ai-corrected-en">{review.corrected}</p>
        </div>
      ) : null}
    </div>
  );
}
