import { useRef, useState } from 'react';

/**
 * 실전 답변 도우미 — 한국어 단어·표현을 영어로 바꿔 답변에 넣는다.
 * 구글 번역(비공식 gtx 엔드포인트)을 브라우저에서 바로 부르고,
 * 네트워크·CORS 로 막히면 구글 번역 페이지를 새 탭으로 여는 길을 안내한다.
 */

const ENDPOINT = 'https://translate.googleapis.com/translate_a/single';

export function translateUrl(text: string): string {
  return 'https://translate.google.com/?sl=ko&tl=en&text=' + encodeURIComponent(text) + '&op=translate';
}

async function fetchTranslation(text: string, signal: AbortSignal): Promise<string> {
  const url = ENDPOINT + '?client=gtx&sl=ko&tl=en&dt=t&q=' + encodeURIComponent(text);
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const data: unknown = await res.json();
  const rows = Array.isArray(data) && Array.isArray(data[0]) ? (data[0] as unknown[]) : [];
  const out = rows
    .map((row) => (Array.isArray(row) && typeof row[0] === 'string' ? (row[0] as string) : ''))
    .join('')
    .trim();
  if (!out) throw new Error('빈 번역');
  return out;
}

interface TranslateHelperProps {
  onSpeak: (text: string, rate: number) => void;
  /** 번역 결과를 답변 입력창 끝에 붙인다 */
  onInsert: (english: string) => void;
}

export default function TranslateHelper({ onSpeak, onInsert }: TranslateHelperProps) {
  const [open, setOpen] = useState(false);
  const [ko, setKo] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [failed, setFailed] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const ask = async () => {
    const text = ko.trim();
    if (!text || loading) return;
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = setTimeout(() => controller.abort(), 8000);
    setLoading(true);
    setFailed(false);
    setResult('');
    try {
      const english = await fetchTranslation(text, controller.signal);
      setResult(english);
    } catch {
      setFailed(true);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  return (
    <div className="tr-helper">
      <button
        className="tr-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        🌐 한→영 단어·표현 도우미 <span aria-hidden="true">{open ? '▴' : '▾'}</span>
      </button>

      {open ? (
        <div className="tr-body">
          <p className="tr-sub">떠오르지 않는 표현을 한국어로 적으면 영어로 바꿔 답변에 넣어 드려요. (구글 번역)</p>
          <div className="tr-row">
            <input
              className="tr-input"
              type="text"
              value={ko}
              placeholder="예) 방을 바꿀 수 있을까요?"
              aria-label="한국어 단어·표현"
              onChange={(e) => setKo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void ask();
                }
              }}
            />
            <button className="btn primary tr-go" type="button" onClick={() => void ask()} disabled={loading || !ko.trim()}>
              {loading ? '번역 중…' : '번역하기'}
            </button>
          </div>

          {result ? (
            <div className="tr-result" role="status">
              <p className="tr-en">{result}</p>
              <div className="tr-acts">
                <button className="btn soft" type="button" onClick={() => onSpeak(result, 1)}>
                  🔊 듣기
                </button>
                <button className="btn soft" type="button" onClick={() => onInsert(result)}>
                  + 내 답변에 넣기
                </button>
              </div>
            </div>
          ) : null}

          {failed ? (
            <div className="tr-fail" role="status">
              <p>브라우저에서 바로 번역하지 못했어요. 구글 번역 페이지에서 확인해 보세요.</p>
              <a className="btn soft" href={translateUrl(ko.trim())} target="_blank" rel="noreferrer">
                ↗ 구글 번역에서 열기
              </a>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
