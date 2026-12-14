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

function speakWithSynth(text: string, rate: number, onEnd?: () => void): boolean {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
  try {
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice = voices.filter((v) => v.lang && v.lang.indexOf('en') === 0)[0];
    if (enVoice) u.voice = enVoice;
    if (onEnd) {
      u.onend = () => onEnd();
    }
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export interface SpeakOptions {
  /** 이 대사를 다 읽었을 때 (자동 재생이 다음 대사로 넘어간다) */
  onEnd?: () => void;
  /** 재생 자체가 실패했을 때 */
  onError?: () => void;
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
    if (!speakWithSynth(t, r, finish)) fail();
    return;
  }

  let settled = false;
  const fallback = () => {
    if (settled || my !== ttsToken) return;
    settled = true;
    ttsMp3Fails += 1;
    if (ttsMp3Fails >= 2) ttsMp3Off = true;
    if (!speakWithSynth(t, r, finish)) fail();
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
