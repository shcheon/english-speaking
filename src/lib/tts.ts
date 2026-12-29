/* ==================== 음성 재생 ====================
   미니앱(아이폰 WKWebView)에서는 window.speechSynthesis 가 무음인 경우가 많아
   백엔드가 내려주는 MP3(api/tts) 를 <audio> 로 재생한다.
   백엔드가 없는 정적 웹(GitHub Pages)에서는 예전처럼 speechSynthesis 로 폴백한다.

   onEnd 는 대사 하나가 끝났을 때 부른다 — 개념 화면의 '전체 듣기'(자동 재생)가
   다음 대사로 넘어가는 신호로 쓴다. 끝 이벤트가 오지 않는 경우를 대비해
   문장 길이로 계산한 안전 타이머도 함께 둔다. */

declare global {
  interface Window {
    /** 미니앱 백엔드(api/load)가 넣어 주는 초기 데이터. 있으면 MP3 를 쓸 수 있다. */
    initialData?: unknown;
  }
}

let ttsAudio: HTMLAudioElement | null = null;
let ttsToken = 0;
let ttsMp3Fails = 0;
/** 백엔드 /api/load 의 응답이 window.initialData 로 들어오면 미니앱(MP3 사용 가능) */
let ttsMp3Off = typeof window.initialData === 'undefined';
/** 지금 재생 중인 문장의 안전 타이머 (끝 이벤트가 오지 않을 때 다음 대사로 넘긴다) */
let ttsSafety: ReturnType<typeof setTimeout> | null = null;

function clearSafety() {
  if (ttsSafety !== null) {
    clearTimeout(ttsSafety);
    ttsSafety = null;
  }
}

function getTtsAudio(): HTMLAudioElement {
  if (!ttsAudio) {
    ttsAudio = document.createElement('audio');
    ttsAudio.setAttribute('playsinline', '');
    ttsAudio.setAttribute('preload', 'auto');
    ttsAudio.style.display = 'none';
    document.body.appendChild(ttsAudio);
  }
  return ttsAudio;
}

/** 문장을 다 읽는 데 걸릴 만한 시간 — 끝 이벤트가 없을 때의 안전장치 (보통은 onend 가 먼저 온다) */
export function speechBudget(text: string): number {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.min(15000, 900 + words * 420);
}

function speakWithSynth(text: string, rate: number, onEnd?: () => void, gender?: VoiceGender): boolean {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
  try {
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voice = pickEnglishVoice(gender);
    if (voice) u.voice = voice;
    /* 원하는 성별 음성이 기기에 없으면 같은 목소리라도 음높이를 바꿔 화자를 구분한다 */
    if (gender && (!voice || voiceGenderOf(voice) !== gender)) {
      u.pitch = gender === 'male' ? 0.75 : 1.15;
    }
    if (onEnd) {
      u.onend = () => onEnd();
    }
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

/* ---------- 고품질 영어 음성 우선 고르기 (v3.3.0) ----------
   아이폰에서 설정 → 손쉬운 사용 → 읽기 및 말하기 → 음성 → 영어 → Ava(프리미엄) ·
   Samantha(향상됨) 을 받아 두면 speechSynthesis 가 그 목소리를 함께 내려 준다.
   이름에 Premium·Enhanced 가 붙은 목소리를 가장 먼저 고르고, 그다음 Siri · Ava ·
   Samantha 같은 자연스러운 목소리 순으로 고른다. */
const VOICE_NAMES: { name: string; score: number }[] = [
  { name: 'ava', score: 30 },
  { name: 'samantha', score: 28 },
  { name: 'allison', score: 24 },
  { name: 'susan', score: 22 },
  { name: 'zoe', score: 22 },
  { name: 'evan', score: 20 },
  { name: 'nathan', score: 18 },
  { name: 'joelle', score: 18 },
  { name: 'noelle', score: 16 },
  { name: 'alex', score: 15 },
  { name: 'karen', score: 14 },
  { name: 'daniel', score: 12 },
  { name: 'moira', score: 12 },
  { name: 'google us english', score: 26 },
  { name: 'microsoft aria', score: 26 },
  { name: 'microsoft jenny', score: 24 },
];

function voiceScore(voice: SpeechSynthesisVoice): number {
  const name = String(voice.name || '').toLowerCase();
  let score = 0;
  if (/premium|프리미엄/.test(name)) score += 100;
  if (/enhanced|향상/.test(name)) score += 60;
  if (/siri/.test(name)) score += 45;
  const named = VOICE_NAMES.find((item) => name.indexOf(item.name) >= 0);
  if (named) score += named.score;
  if (/natural|neural/.test(name)) score += 35;
  if (/compact|기본/.test(name)) score -= 40;
  if (voice.localService) score += 5;
  return score;
}

/* ---------- 남자·여자 목소리 구분 (v3.6.43) ----------
   다이얼로그는 화자 A를 여자, B를 남자 목소리로 읽는다. 기기 음성 목록에서
   이름으로 성별을 가려 고르고, 원하는 성별이 없으면 가장 좋은 음성으로
   폴백하되 음높이를 바꿔 두 화자가 구분되게 한다. */
export type VoiceGender = 'female' | 'male';

const FEMALE_VOICE_NAMES = [
  'ava', 'samantha', 'allison', 'susan', 'zoe', 'joelle', 'noelle', 'karen', 'moira',
  'victoria', 'fiona', 'tessa', 'veena', 'kate', 'serena', 'stephanie', 'catherine',
  'google us english', 'microsoft aria', 'microsoft jenny', 'microsoft michelle',
  'microsoft zira', 'microsoft hazel', 'female',
];
const MALE_VOICE_NAMES = [
  'evan', 'nathan', 'alex', 'daniel', 'aaron', 'arthur', 'fred', 'george', 'gordon',
  'jamie', 'lee', 'malcolm', 'oliver', 'ralph', 'reed', 'rishi', 'rocko', 'tom',
  'bruce', 'junior', 'albert', 'microsoft david', 'microsoft guy', 'microsoft christopher',
  'microsoft eric', 'microsoft george', 'google uk english male', 'male',
];

export function voiceGenderOf(voice: SpeechSynthesisVoice): VoiceGender | null {
  const name = String(voice.name || '').toLowerCase();
  if (FEMALE_VOICE_NAMES.some((n) => name.indexOf(n) >= 0)) return 'female';
  if (MALE_VOICE_NAMES.some((n) => name.indexOf(n) >= 0)) return 'male';
  return null;
}

const cachedVoices: Partial<Record<VoiceGender | 'any', SpeechSynthesisVoice | null>> = {};
let cachedVoiceKey = '';

/** 지금 기기에 있는 영어 음성 중 가장 자연스러운 것 하나 (gender를 주면 그 성별 우선) */
export function pickEnglishVoice(gender?: VoiceGender): SpeechSynthesisVoice | null {
  if (!('speechSynthesis' in window) || !window.speechSynthesis.getVoices) return null;
  let voices: SpeechSynthesisVoice[] = [];
  try {
    voices = window.speechSynthesis.getVoices() || [];
  } catch {
    return null;
  }
  const english = voices.filter((voice) => String(voice.lang || '').toLowerCase().indexOf('en') === 0);
  if (!english.length) return null;
  const key = english.map((voice) => voice.name + '|' + voice.lang).join(',');
  const slot = gender || 'any';
  if (cachedVoiceKey === key && slot in cachedVoices) return cachedVoices[slot] || null;
  if (cachedVoiceKey !== key) {
    cachedVoiceKey = key;
    delete cachedVoices.any;
    delete cachedVoices.female;
    delete cachedVoices.male;
  }
  const ranked = english
    .map((voice) => ({ voice, score: voiceScore(voice) + (String(voice.lang).toLowerCase() === 'en-us' ? 4 : 0) }))
    .sort((a, b) => b.score - a.score);
  /* 원하는 성별이 있으면 그중 가장 좋은 것, 없으면 전체에서 가장 좋은 것으로 폴백 */
  const best = (gender ? ranked.find((item) => voiceGenderOf(item.voice) === gender) : undefined) || ranked[0];
  cachedVoices[slot] = best ? best.voice : null;
  return cachedVoices[slot] || null;
}

/* 음성 목록은 브라우저가 늦게 채우기도 한다 — voiceschanged 가 오면 다시 고른다 */
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      cachedVoiceKey = '';
    });
  } catch {
    /* 이벤트를 지원하지 않는 브라우저 */
  }
}

export interface SpeakOptions {
  /** 이 대사를 다 읽었을 때 (자동 재생이 다음 대사로 넘어간다) */
  onEnd?: () => void;
  /** 재생 자체가 실패했을 때 */
  onError?: () => void;
  /** 다이얼로그 화자 목소리 — 여자/남자 음성을 골라 읽는다 (없으면 폴백) */
  voice?: VoiceGender;
}

/** 지금 재생 중인 음성을 멈춘다 (자동 재생 정지·화면 이동) */
export function stopSpeak(): void {
  ttsToken += 1;
  clearSafety();
  try {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) window.speechSynthesis.cancel();
  } catch {
    /* speechSynthesis 가 없는 브라우저 */
  }
  if (ttsAudio) {
    try {
      ttsAudio.pause();
    } catch {
      /* 이미 멈춘 오디오 */
    }
  }
}

/**
 * 영어 문장을 읽어 준다. `rate` 는 0.8(느리게) 또는 1.0.
 * 둘 다 실패하면 `onError` 로 알린다.
 */
export function speakText(
  text: string | null | undefined,
  rate?: number,
  onError?: () => void,
  onEnd?: () => void,
  gender?: VoiceGender,
): void {
  const r = rate || 1.0;
  const t = String(text == null ? '' : text).trim();
  if (!t) return;
  const my = ++ttsToken;
  clearSafety();
  const fail = onError || (() => {});
  let finished = false;
  const finish = () => {
    if (finished || my !== ttsToken) return;
    finished = true;
    clearSafety();
    if (onEnd) onEnd();
  };

  // 끝 이벤트가 오지 않아도 다음 대사로 넘어갈 수 있게 안전 타이머를 건다.
  if (onEnd) {
    ttsSafety = setTimeout(finish, speechBudget(t) + 1200);
  }

  if (ttsMp3Off) {
    if (!speakWithSynth(t, r, finish, gender)) fail();
    return;
  }

  let settled = false;
  const fallback = () => {
    if (settled || my !== ttsToken) return;
    settled = true;
    ttsMp3Fails += 1;
    if (ttsMp3Fails >= 2) ttsMp3Off = true;
    if (!speakWithSynth(t, r, finish, gender)) fail();
  };

  try {
    const a = getTtsAudio();
    a.onplaying = () => {
      ttsMp3Fails = 0;
      settled = true;
    };
    a.onerror = fallback;
    a.onended = finish;
    a.pause();
    try {
      a.playbackRate = r;
    } catch {
      /* playbackRate 미지원 브라우저는 기본 속도로 재생 */
    }
    // iOS 사파리는 메타데이터를 읽은 뒤 playbackRate 를 1 로 되돌리는 경우가 있어 한 번 더 지정한다.
    a.onloadedmetadata = () => {
      if (my !== ttsToken) return;
      try {
        a.playbackRate = r;
      } catch {
        /* 속도 조절 실패는 재생 자체에 영향을 주지 않는다 */
      }
    };
    // 탭 이벤트 안에서 곧바로 src 지정 + play() 해야 iOS 오디오 차단을 피할 수 있다.
    a.src = 'api/tts?q=' + encodeURIComponent(t);
    const p = a.play();
    if (p && typeof p.catch === 'function') {
      p.catch((err: unknown) => {
        // 빠르게 다시 탭해 앞 재생이 끊긴 경우(AbortError)는 실패로 보지 않는다.
        if (err && (err as DOMException).name === 'AbortError') return;
        fallback();
      });
    }
  } catch {
    fallback();
  }
}
