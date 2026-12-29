# 글꼴 — 프리텐다드 (Pretendard Variable)

v3.6.43부터 앱 글꼴은 프리텐다드입니다. `index.html`에서 jsDelivr CDN의
다이내믹 서브셋 CSS를 불러오고, `--font`(`src/styles/02-theme-shell.css`) 첫 글꼴이
`'Pretendard Variable'`입니다. 서비스 워커가 CDN 글꼴 파일을 캐시해 오프라인에서도
같은 글꼴로 뜨고, 캐시가 없으면 기기 기본 글꼴(Apple SD Gothic Neo 등)로 보입니다.

이 폴더의 나눔스퀘어라운드 woff2는 v3.6.42까지 쓰던 글꼴로, 지금은 쓰지 않습니다.
