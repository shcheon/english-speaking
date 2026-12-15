import type { SceneArtId } from '../data/tutorial';

/**
 * 상황 배경 일러스트 — 바깥 파일 없이 그리는 자체 SVG.
 * 단일 HTML·오프라인 미니앱에서도 깨지지 않도록 도형만 쓴다.
 */

interface SceneArtProps {
  id: SceneArtId;
  /** 화면에 붙는 클래스 (높이·라운드는 CSS 가 정한다) */
  className?: string;
}

const SKY: Record<string, [string, string]> = {
  airport: ['#DCEBFF', '#F2F8FF'],
  hotel: ['#E7E2FF', '#F6F4FF'],
  restaurant: ['#FFE7D6', '#FFF8F1'],
  cafe: ['#F3E3D3', '#FFF9F2'],
  transit: ['#DDEAF6', '#F4FAFF'],
  shopping: ['#FFE3EC', '#FFF6F9'],
  tour: ['#DFF3E6', '#F4FFF8'],
  taxi: ['#FFEFCF', '#FFFBF1'],
  pharmacy: ['#DFF5F1', '#F4FFFC'],
  street: ['#E3EEF9', '#F7FBFF'],
  talk: ['#E4E9FF', '#F6F8FF'],
  memory: ['#FFE9D9', '#FFF9F4'],
  change: ['#E1F0E4', '#F5FBF6'],
  room: ['#EDE6DC', '#FBF8F3'],
  desk: ['#E2E7F0', '#F7F9FC'],
  hobby: ['#FFE6DE', '#FFF8F5'],
  travel: ['#D9EEFF', '#F3FAFF'],
  phone: ['#E6E4F1', '#F8F7FC'],
  stage: ['#E7E0FF', '#FBF7FF'],
};

const INK = '#2B3440';
const SOFT = '#7C8795';

/** 장면마다 다른 그림 — 좌표는 viewBox 0 0 320 120 안에서 쓴다 */
function shapes(id: SceneArtId) {
  switch (id) {
    case 'airport':
      return (
        <>
          <circle cx="252" cy="30" r="14" fill="#FFD9A0" />
          <path d="M20 78h280v6H20z" fill="#C9D9EA" />
          <path d="M60 52l58 14-58 14 8-14-8-14z" fill={INK} opacity="0.82" />
          <path d="M150 44h34v10h-34zM190 48h48v6h-48z" fill="#9DB4CB" />
          <rect x="20" y="20" width="26" height="58" rx="4" fill="#FFFFFF" opacity="0.55" />
          <rect x="274" y="34" width="26" height="44" rx="4" fill="#FFFFFF" opacity="0.5" />
        </>
      );
    case 'hotel':
      return (
        <>
          <rect x="96" y="18" width="128" height="84" rx="6" fill="#FFFFFF" />
          <rect x="96" y="18" width="128" height="16" rx="6" fill="#7C6BE0" />
          <g fill="#D8D3F5">
            <rect x="110" y="46" width="20" height="16" rx="2" />
            <rect x="140" y="46" width="20" height="16" rx="2" />
            <rect x="170" y="46" width="20" height="16" rx="2" />
            <rect x="200" y="46" width="14" height="16" rx="2" />
            <rect x="110" y="72" width="20" height="16" rx="2" />
            <rect x="140" y="72" width="20" height="16" rx="2" />
          </g>
          <rect x="170" y="72" width="44" height="30" rx="3" fill="#7C6BE0" opacity="0.35" />
          <circle cx="62" cy="76" r="16" fill="#9FCDA6" />
          <rect x="60" y="76" width="4" height="14" fill="#6F9E78" />
        </>
      );
    case 'restaurant':
      return (
        <>
          <circle cx="58" cy="34" r="16" fill="#FFE0B8" />
          <ellipse cx="160" cy="86" rx="110" ry="16" fill="#E8D3BE" />
          <ellipse cx="126" cy="80" rx="26" ry="8" fill="#FFFFFF" />
          <ellipse cx="126" cy="77" rx="18" ry="5" fill="#F2B183" />
          <ellipse cx="198" cy="82" rx="22" ry="7" fill="#FFFFFF" />
          <ellipse cx="198" cy="79" rx="14" ry="4" fill="#A8CE9A" />
          <path d="M246 52h10v26a6 6 0 0 0 6 6v6h-22v-6a6 6 0 0 0 6-6V52z" fill="#8FA7C0" />
          <path d="M40 60l10 40M70 60l-10 40M40 60h30" stroke="#B9C6D4" strokeWidth="3" fill="none" />
        </>
      );
    case 'cafe':
      return (
        <>
          <rect x="104" y="44" width="76" height="46" rx="10" fill="#FFFFFF" />
          <path d="M180 54h12a14 14 0 0 1 0 28h-12" fill="none" stroke="#FFFFFF" strokeWidth="8" />
          <rect x="118" y="40" width="48" height="8" rx="4" fill="#E4C7A6" />
          <path d="M132 26c6-8-6-12 0-20M152 28c6-8-6-12 0-20" stroke="#C8B6A4" strokeWidth="3" fill="none" strokeLinecap="round" />
          <ellipse cx="142" cy="98" rx="52" ry="7" fill="#EADCCB" />
          <path d="M246 42h30l-6 40h-18z" fill="#9AAFC4" />
        </>
      );
    case 'transit':
      return (
        <>
          <rect x="86" y="22" width="148" height="70" rx="14" fill="#6C9BD6" />
          <rect x="102" y="36" width="52" height="30" rx="6" fill="#DCEBFF" />
          <rect x="166" y="36" width="52" height="30" rx="6" fill="#DCEBFF" />
          <rect x="118" y="74" width="84" height="8" rx="4" fill="#4A79B4" />
          <path d="M20 100h280" stroke="#B9CBDD" strokeWidth="4" />
          <path d="M40 92h30M250 92h30" stroke="#B9CBDD" strokeWidth="4" />
          <circle cx="240" cy="34" r="12" fill="#CDE3F7" />
        </>
      );
    case 'shopping':
      return (
        <>
          <path d="M60 40h200v8H60z" fill="#E88AA8" />
          <path d="M60 48h200l-8 52H68z" fill="#FBD3E0" />
          <rect x="114" y="20" width="92" height="22" rx="8" fill="#FFFFFF" />
          <path d="M126 62h28v26h-28zM170 62h28v26h-28z" fill="#E88AA8" opacity="0.4" />
          <path d="M40 76h16l8 18h28" stroke="#B9C6D4" strokeWidth="4" fill="none" />
        </>
      );
    case 'tour':
      return (
        <>
          <path d="M20 92l58-46 44 34 34-26 44 38v10H20z" fill="#B7DCC3" />
          <path d="M20 100h280v6H20z" fill="#8FBFA0" />
          <rect x="196" y="26" width="88" height="34" rx="8" fill="#FFFFFF" />
          <path d="M212 40h56M212 50h34" stroke="#9FCDA6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="80" cy="30" r="12" fill="#FFE0A8" />
        </>
      );
    case 'taxi':
      return (
        <>
          <path d="M42 84h236v-14a10 10 0 0 0-10-10H206l-18-18H112l-14 18H52a10 10 0 0 0-10 10v14z" fill="#F2C14E" />
          <rect x="126" y="46" width="58" height="16" rx="4" fill="#DCEBFF" />
          <circle cx="92" cy="88" r="12" fill={INK} />
          <circle cx="230" cy="88" r="12" fill={INK} />
          <rect x="146" y="22" width="28" height="10" rx="4" fill="#FFFFFF" />
          <path d="M20 100h280" stroke="#C9D3DE" strokeWidth="3" />
        </>
      );
    case 'pharmacy':
      return (
        <>
          <rect x="94" y="26" width="132" height="72" rx="8" fill="#FFFFFF" />
          <rect x="94" y="26" width="132" height="14" rx="8" fill="#69C6B4" />
          <path d="M152 54h16v8h8v16h-8v8h-16v-8h-8V62h8z" fill="#69C6B4" />
          <rect x="112" y="80" width="18" height="12" rx="2" fill="#CDEDE6" />
          <rect x="192" y="80" width="18" height="12" rx="2" fill="#CDEDE6" />
          <circle cx="44" cy="66" r="14" fill="#CDEDE6" />
        </>
      );
    case 'street':
      return (
        <>
          <rect x="26" y="34" width="52" height="64" rx="4" fill="#FFFFFF" />
          <rect x="88" y="18" width="60" height="80" rx="4" fill="#EDF3F9" />
          <rect x="158" y="42" width="48" height="56" rx="4" fill="#FFFFFF" />
          <g fill="#C7D8E7">
            <rect x="36" y="46" width="12" height="10" rx="2" />
            <rect x="54" y="46" width="12" height="10" rx="2" />
            <rect x="100" y="32" width="14" height="12" rx="2" />
            <rect x="122" y="32" width="14" height="12" rx="2" />
            <rect x="100" y="54" width="14" height="12" rx="2" />
            <rect x="168" y="54" width="12" height="10" rx="2" />
          </g>
          <circle cx="246" cy="58" r="20" fill="#A6CE9B" />
          <rect x="243" y="74" width="6" height="24" fill="#7C9E74" />
          <path d="M20 98h280" stroke="#C9D3DE" strokeWidth="3" />
        </>
      );
    case 'talk':
      return (
        <>
          <path d="M40 30h104a10 10 0 0 1 10 10v34a10 10 0 0 1-10 10h-64l-18 14V84H40a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10z" fill="#FFFFFF" />
          <path d="M186 52h74a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-8v14l-18-14h-48a10 10 0 0 1-10-10V62a10 10 0 0 1 10-10z" fill="#3182F6" opacity="0.85" />
          <g fill="#C3D3E6">
            <rect x="52" y="48" width="70" height="6" rx="3" />
            <rect x="52" y="62" width="48" height="6" rx="3" />
          </g>
          <g fill="#EAF2FF">
            <rect x="198" y="68" width="48" height="6" rx="3" />
            <rect x="198" y="80" width="30" height="6" rx="3" />
          </g>
        </>
      );
    case 'memory':
      return (
        <>
          <rect x="82" y="26" width="156" height="76" rx="8" fill="#FFFFFF" />
          <rect x="94" y="38" width="132" height="52" rx="4" fill="#FFE0C2" />
          <circle cx="124" cy="56" r="10" fill="#FFC98B" />
          <path d="M94 90l36-30 28 22 22-16 46 24v6H94z" fill="#C7A98F" opacity="0.7" />
          <path d="M60 44h14M60 60h14M60 76h14" stroke="#E4C7A6" strokeWidth="4" strokeLinecap="round" />
          <path d="M256 44h14M256 60h14M256 76h14" stroke="#E4C7A6" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'change':
      return (
        <>
          <path d="M52 84c26-34 44-6 62-22s34-24 52-12 32 10 50-8" stroke="#7FBF95" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M52 96h216" stroke="#C7DED0" strokeWidth="4" strokeLinecap="round" />
          <path d="M206 30l20 6-10 16" stroke="#3182F6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 60l-20-6 10-16" stroke="#3182F6" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="70" cy="30" r="10" fill="#FFE0A8" />
        </>
      );
    case 'room':
      return (
        <>
          <rect x="30" y="26" width="98" height="66" rx="6" fill="#FFFFFF" />
          <rect x="40" y="34" width="78" height="50" rx="3" fill="#DCEBFF" />
          <path d="M40 84l22-22 16 14 14-10 26 18v0z" fill="#A9C7E6" opacity="0.6" />
          <rect x="150" y="62" width="118" height="24" rx="8" fill="#C9B7A4" />
          <rect x="156" y="48" width="106" height="18" rx="8" fill="#E0D3C4" />
          <rect x="262" y="34" width="12" height="30" rx="6" fill="#A6CE9B" />
          <rect x="252" y="60" width="32" height="12" rx="4" fill="#C7A98F" />
          <path d="M20 96h280" stroke="#DCD2C6" strokeWidth="3" />
        </>
      );
    case 'desk':
      return (
        <>
          <rect x="70" y="24" width="150" height="62" rx="6" fill="#FFFFFF" />
          <rect x="80" y="32" width="130" height="46" rx="3" fill="#DDE7F5" />
          <rect x="118" y="86" width="54" height="6" rx="3" fill="#C3CFDE" />
          <rect x="234" y="52" width="30" height="44" rx="6" fill={INK} opacity="0.85" />
          <rect x="240" y="60" width="18" height="26" rx="2" fill="#8FB8E8" />
          <path d="M20 96h280" stroke="#D3DCE7" strokeWidth="3" />
        </>
      );
    case 'hobby':
      return (
        <>
          <circle cx="104" cy="60" r="30" fill="#FFB59B" />
          <path d="M104 30a30 30 0 0 1 0 60z" fill="#FF9A78" />
          <circle cx="200" cy="44" r="16" fill="#A6CE9B" />
          <path d="M186 96l28-34 28 34" fill="#C7E3C9" />
          <path d="M40 96h240" stroke="#E3D5CC" strokeWidth="3" />
        </>
      );
    case 'travel':
      return (
        <>
          <path d="M60 70l76 18-76 18 10-18-10-18z" fill="#FFFFFF" />
          <path d="M150 58h48v8h-48zM206 62h56v5h-56z" fill="#BCD4EA" />
          <ellipse cx="102" cy="34" rx="40" ry="16" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="232" cy="88" rx="34" ry="14" fill="#FFFFFF" opacity="0.7" />
          <circle cx="252" cy="30" r="14" fill="#FFD9A0" />
          <path d="M20 104h280" stroke="#C6DCEF" strokeWidth="3" />
        </>
      );
    case 'phone':
      return (
        <>
          <rect x="122" y="16" width="76" height="88" rx="14" fill={INK} />
          <rect x="130" y="26" width="60" height="66" rx="6" fill="#DCEBFF" />
          <circle cx="160" cy="98" r="4" fill="#FFFFFF" />
          <path d="M96 52c-10 10-10 22 0 32M224 52c10 10 10 22 0 32" stroke="#9FB6CC" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M84 40c-16 16-16 38 0 54M236 40c16 16 16 38 0 54" stroke="#C7D8E7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );
    case 'stage':
      return (
        <>
          {/* 무대 — 스포트라이트 두 줄기와 가운데 마이크 */}
          <path d="M120 6l30 92h-44z" fill="#FFFFFF" opacity="0.55" />
          <path d="M200 6l-30 92h44z" fill="#FFFFFF" opacity="0.45" />
          <rect x="20" y="100" width="280" height="8" rx="4" fill="#C9BFE8" />
          <rect x="156" y="58" width="8" height="42" rx="4" fill={INK} />
          <rect x="140" y="96" width="40" height="8" rx="4" fill={SOFT} />
          <circle cx="160" cy="48" r="12" fill={INK} />
          <path d="M148 44a12 12 0 0 0 24 0" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <path d="M84 62c14-10 28-10 42 0M236 62c-14-10-28-10-42 0" stroke="#B6A8DE" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="62" cy="46" r="6" fill="#FFD9A0" />
          <circle cx="252" cy="40" r="6" fill="#FFD9A0" />
        </>
      );
    default:
      return null;
  }
}

export default function SceneArt({ id, className }: SceneArtProps) {
  const sky = SKY[id] ?? SKY.street;
  const gid = 'scene-' + id;
  return (
    <svg
      className={'scene-art' + (className ? ' ' + className : '')}
      viewBox="0 0 480 120"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="상황 배경 그림"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="100%" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width="480" height="120" fill={`url(#${gid})`} />
      <circle cx="46" cy="100" r="34" fill="#FFFFFF" opacity="0.32" />
      <circle cx="432" cy="26" r="30" fill="#FFFFFF" opacity="0.28" />
      <g transform="translate(80 0)">{shapes(id)}</g>
      <rect width="480" height="120" fill="none" stroke={SOFT} strokeOpacity="0.1" />
    </svg>
  );
}
