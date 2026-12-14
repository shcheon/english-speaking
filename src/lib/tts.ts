/* ==================== 음성 재생 ====================
   미니앱(아이폰 WKWebView)에서는 window.speechSynthesis 가 무음인 경우가 많아
   백엔드가 내려주는 MP3(api/tts) 를 <audio> 로 재생한다.
   백엔드가 없는 정적 웹(GitHub Pages)에서는 예전처럼 speechSynthesis 로 폴백한다. */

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

function speakWithSynth(text: string, rate: number): boolean {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return false;
  try {
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice = voices.filter((v) => v.lang && v.lang.indexOf('en') === 0)[0];
    if (enVoice) u.voice = enVoice;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

/**
 * 영어 문장을 읽어 준다. `rate` 는 0.8(느리게) 또는 1.0.
 * 둘 다 실패하면 `onError` 로 알린다.
 */
export function speakText(text: string | null | undefined, rate?: number, onError?: () => void): void {
  const r = rate || 1.0;
  const t = String(text == null ? '' : text).trim();
  if (!t) return;
  const my = ++ttsToken;
  const fail = onError || (() => {});

  if (ttsMp3Off) {
    if (!speakWithSynth(t, r)) fail();
    return;
  }

  let settled = false;
  const fallback = () => {
    if (settled || my !== ttsToken) return;
    settled = true;
    ttsMp3Fails += 1;
    if (ttsMp3Fails >= 2) ttsMp3Off = true;
    if (!speakWithSynth(t, r)) fail();
  };

  try {
    const a = getTtsAudio();
    a.onplaying = () => {
      ttsMp3Fails = 0;
      settled = true;
    };
    a.onerror = fallback;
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
