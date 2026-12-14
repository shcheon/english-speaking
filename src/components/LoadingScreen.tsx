import { BrandMark } from './Icons';

interface LoadingScreenProps {
  /** 사라질 때는 부드럽게 흐려진다. */
  leaving?: boolean;
}

/**
 * 첫 화면이 빈 카드로 깜빡이지 않도록, 글꼴과 첫 그림이 준비되는 동안 보여 주는 화면.
 * 리치봉봉의 LoadingScreen 과 같은 골격 — 앱 그림 · 한 줄 문구 · 진행 막대.
 */
export default function LoadingScreen({ leaving }: LoadingScreenProps) {
  return (
    <div className={`boot${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <span className="boot-bag">
        <BrandMark className="boot-mark" />
      </span>
      <p className="boot-label">문장 펴는 중</p>
      <span className="boot-bar" aria-hidden="true">
        <span />
      </span>
    </div>
  );
}
