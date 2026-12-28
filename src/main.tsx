import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// 오프라인 모드 — 한 번 열어 본 화면 파일을 기기에 저장해 인터넷 없이도 열리게 한다 (리치봉봉과 같은 방식).
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* 파일이 없거나 막힌 곳(일부 인앱 브라우저)에서는 그냥 둔다 */
    });
  });
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
