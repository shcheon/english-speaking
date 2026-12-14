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
  },
  server: {
    port: 5175,
    open: false,
  },
});
