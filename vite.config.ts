import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages 는 https://shcheon.github.io/english-speaking/ 하위 경로로 서비스하므로
// 자산 경로가 그 아래에서 맞도록 base 를 저장소 이름으로 고정한다.
// (로컬 미리보기는 `npm run preview` 로 dist 를 같은 경로 규칙으로 확인할 수 있다.)
export default defineConfig({
  base: '/english-speaking/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
    /* v3.0.0 — 앱 코드와 라이브러리를 나눠 첫 화면 JS 를 가볍게 유지한다.
       (학습 콘텐츠는 DB 에서 받으므로 번들에 없다) */
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.indexOf('node_modules/@supabase') >= 0) return 'supabase';
          if (id.indexOf('node_modules/react') >= 0 || id.indexOf('node_modules/scheduler') >= 0) return 'react';
          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 400,
  },
  server: {
    port: 5175,
    open: false,
  },
});
