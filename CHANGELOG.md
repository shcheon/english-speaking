# 변경이력

영어스피킹의 버전별 기록입니다. 앱 안에서는 사이드 메뉴(☰) → 변경이력에서 같은 내용을 봅니다.
(같은 내용이 `src/data/changelog.ts` · `public/changelog.json` 에도 있습니다.)

## v2.6.0 — 2026-12-15

**튜토리얼 5단계 · 단어·문장 패턴 퀴즈 · 표현 복습**

- [Feat] src/data/tutorial*.ts 신설 — 튜토리얼 5단계(모드·카테고리·개념·연습·실전) 데이터: 관광여행 10상황 · 느낌·경험 3레슨 · OPIC 질문 유형 6 × 상황 6 = 36레슨
- [Feat] TutorialTab — 5단계 스텝퍼(느낌·경험은 카테고리 단계 생략 표시), 역할명이 붙은 대화를 한 대사씩 Prev/Next(진행도 n/N), 한국어 보기 토글, 대화를 끝까지 보면 중요 표현·문법 설명이 열림
- [Feat] SceneArt — 상황마다 자체 SVG 장면 배경(단일 HTML·오프라인에서도 깨지지 않음), 대화 위에 장면·역할 칩(여행객(나) / 호텔 직원, Ava(면접관) / 응시자(나) 등)
- [Feat] TutorialTab 연습 — 표현·패턴·시제·관사를 묻는 객관식 3문항, 선택 즉시 정오와 한 줄 해설, 보기 순서를 문제마다 돌려 정답 위치가 고정되지 않게 함
- [Feat] TutorialTab 실전 — 응용 질문 🔊·0.8x, 주관식 답변 제출 시 질문·내 답변·모드/카테고리·날짜를 eng_tutorial_log(최근 60건)에 저장, 기록 목록·삭제·prompt: 피클 AI 검토 링크
- [Feat] lib/quiz.ts 신설 — 단어 2유형(뜻 고르기·예문 빈칸) 72단어 144문항, 문장 패턴 3유형(뜻→패턴·패턴→뜻·예문 빈칸) 45패턴 135문항, 같은 문제는 늘 같은 보기 순서(해시 기반)
- [Feat] WordsTab·PatternsTab — 필터(전체 / OPIc 빈출 / 일상·여행 필수, 전체 / 관광·여행 / 일상·회화 / OPIc), 진행률·이번 판 정답·오답, 맞힌 문제는 다시 출제하지 않고 모두 맞히면 완료 상태와 초기화 버튼
- [Feat] lib/useQuiz.ts — 맞힌 시각(masteredAt)·마지막 학습 시각(lastReviewedAt)을 eng_word_q_*·eng_pattern_q_*에 남기고, 틀린 문제는 이번 판 뒤로 보내 다시 만나게 함
- [Feat] ReviewTab 표현 복습 — 이미 맞힌 단어·문장 패턴 문제를 lastReviewedAt 오름차순(가장 오래된 순)으로 다시 출제, 다시 맞히면 시각을 갱신해 다음 복습에서 뒤 순번이 되게 함, 카드에 마지막 학습일 표시
- [UI] SidePanel — 학습 3메뉴(튜토리얼 학습·단어·문장 패턴), 실전은 실전 모드만, 복습은 표현 복습 하나로 정리(실전 기록·복습 필요만 항목 제거)
- [UI] StatsTab — 요약 / 실전 기록 / 튜토리얼 답변 세그먼트, 맞힌 단어·문장 패턴 목록(맞힌 날짜 포함), 약점·상황별 마스터 진행률 유지; ExamLogTab 은 내 기록 안에서 연다
- [Fix] 느낌·경험 말하기는 카테고리 없이 모드 선택 뒤 바로 개념으로 이동하고, 스텝퍼에 생략 표시를 둠
- [Refactor] CourseTab·data/course.ts 제거 — CourseTrack 타입은 lib/types.ts 로, 약점 태그 이동은 새 튜토리얼 레슨·문장 패턴 화면으로 재매핑
- [Docs] README·앱 소개·학습 방법을 튜토리얼 5단계 · 단어/문장 패턴 퀴즈 · 표현 복습 흐름으로 고침

## v2.5.1 — 2026-12-15

**학습 메뉴 정리 — 기습 질문 · 새 문제 만들기 제거**

- [Refactor] AppView 에서 `lesson` 제거 — 사이드 서랍 ① 학습은 4단계 학습(CourseTab) 하나로 정리, 첫 화면도 4단계 학습
- [Refactor] LessonTab·AnswerPane·ModelPane·Puzzle·JumpPanel 삭제, 기습 질문 화면의 상태·이동(상황 선택·번호 이동·이전/다음·가리기·모범 답변 훈련)을 App 에서 제거
- [Refactor] 문제 생성기 제거 — `data/templates.ts`·`lib/generator.ts`·`lib/text.ts` 삭제, 6,041조합 생성·유형 칩·최근 조합 기억(`eng_gen_recent`) 중단
- [Refactor] `lib/items.ts` 신설 — ALL_ITEMS·typeLabel·TYPE_LABELS 만 남겨 복습장·내 기록이 그대로 쓰게 함, 복습장은 새로 만든 문제 합치기를 그만두고 300문장만 다룸
- [UI] Header — 기습 질문 화면에만 있던 🎲 랜덤 단추 제거, 화면 제목 목록에서 기습 질문 제거
- [UI] ExamTab — 복습장에서 가져온 문장을 그대로 띄우는 자리(custom)와, 제출 뒤 ★ 복습장에 담기 단추 추가(별표를 남기던 화면이 사라져 옮겨 옴)
- [Fix] 복습장 연습하기 — 기습 질문 화면 대신 실전 모드에 그 문장을 띄워 답하고 채점받게 연결(모든 300문장, OPIc 50문장 포함)
- [Fix] 실전 모드 다른 질문·다음 질문이 학습 화면의 상황(currentCat)을 보던 것을 실전 트랙의 상황(examCat)으로 바로잡음
- [Docs] 앱 소개·학습 방법·README 를 4단계 학습 · 실전 모드 · 복습장 흐름으로 고침
- [Infra] 이전에 만들었던 생성 문제 저장 키(`eng_gen_saved`·`eng_gen_recent`)는 더 읽지 않음 — 학습 기록 초기화에서 함께 지움

## v2.2.0 — 2026-12-14

**실전 모드 — 상황별 출제 · 답변 제출 · 3단 피드백 · 실전 기록**

- [Feat] ExamTab 실전 모드 — 상황을 고르면 그 상황의 질문 하나가 나오고, 🔊 질문 듣기·🐢 0.8x 와 답변 입력칸·답변 제출만 남겨 학습 도구를 숨김
- [Feat] lib/exam.ts gradeAnswer — 기존 checkGrammar·reviewAnswer 결과를 ① 잘한 점 ② 아쉬운 점 ③ 보완점 세 묶음으로 나눠 생성, 질문 핵심어·연결어·답변 길이·유형별 시제까지 확인
- [Feat] 제출 결과 — 모범 답변과 비교(en·ko), 단어·오류·주의 요약, 다시 쓰기·다음 질문·피클 정밀 첨삭 연결
- [Feat] ExamLogTab 실전 기록 — 제출 답변과 피드백을 최근 40건 localStorage(eng_exam_log)에 저장, 문항별 마지막 답변(eng_exam_ans_*), 사이드 메뉴 실전 기록과 내 기록 카드에서 열기, 한 건 삭제
- [UI] SidePanel 네 칸(① 학습 ② 실전 ③ 복습 ④ 내 기록) — 실전 모드·실전 기록 항목과 제출 건수 표시
- [Feat] 실전에서 답한 문장은 마스터·연속 학습일에도 반영, 학습 기록 초기화는 실전 기록까지 함께 지움
- [Docs] src/data/info.ts 앱 소개·학습 방법에 실전 모드 안내 추가

## v2.1.0 — 2026-12-14

**UI 구조를 리치봉봉과 통일 — 머리 · 사이드 서랍 · 변경이력 · 안내 팝업**

- [UI] Header — 화면에 고정된 ☰(menu-btn) + BrandMark + brand-kicker(영어스피킹) + 화면별 제목(기습 질문·표현·복습장·내 기록) + 상태 한 줄(연속일·마스터), 기습 질문 화면에만 head-icon(랜덤)
- [UI] 상단 탭(tabs·tab-btn) 제거 → SidePanel 네 칸(① 학습 ② 실전 ③ 복습 ④ 내 기록)으로 화면 전환 일원화, view-fade 로 전환 애니메이션
- [Feat] SidePanel — 왼쪽에서 미끄러지는 서랍, 화면 왼쪽 가장자리 36px 스와이프로 열기, 패널 왼쪽 스와이프·바깥 누르기·Esc 로 닫기, 닫은 뒤 ☰ 로 초점 복귀
- [Feat] ChangelogDialog + src/data/changelog.ts · public/changelog.json · CHANGELOG.md — 릴리즈 노트 팝업(지금 버전 표시)
- [Feat] InfoDialog + src/data/info.ts — 앱 소개 · 학습 방법 · 기록과 개인정보
- [Feat] LoadingScreen — 글꼴 준비를 기다리는 부트 화면(최소 260ms·최대 900ms), boot.is-leaving 페이드
- [Style] head-icon · dr-quick · dr-me · dr-stack 골격을 토스 팔레트(#3182F6·#F2F4F6·흰 라운드 카드)로 옮김 — 핑크·보라 테마는 쓰지 않음
- [Fix] safe-area — 머리 padding-top · 서랍 상하 · 토스트 · 앱 아래 여백에 env(safe-area-inset-*) 적용
- [Infra] lib/version.ts APP_VERSION 신설, package.json 2.1.0
- [Docs] README UI 구조 절 추가

## v2.0.0 — 2026-12-14

**React · TypeScript · Vite 전환**

- [Infra] React 18 · TypeScript 5.6(strict) · Vite 5 구성, base /english-speaking/
- [Refactor] 단일 index.html → src 모듈 분리 — App.tsx, components(LessonTab·AnswerPane·ModelPane·Puzzle·JumpPanel·ReviewTab·StatsTab·Toast), data(situations·templates), lib(generator·grammar·tts·storage·text·types)
- [Feat] 300문장(a1~o3)·6,041조합 생성기·문법·문장 검토·퍼즐·복습장·기록을 그대로 이전, localStorage 키(eng_done_ 등) 유지
- [Infra] ci/github-pages-deploy.yml — SHA-256 저장소 수동 체크아웃 후 tsc && vite build → GitHub Pages 배포

## v1.2.0 — 2026-12-14

**아이폰 음성 듣기 — MP3 재생과 0.8x 유지**

- [Feat] 미니앱 백엔드 app.py api/tts — 구글 TTS MP3 를 190자 단위로 나눠 받아 캐시, Range 요청에 206 응답
- [Fix] WKWebView 에서 speechSynthesis 가 무음인 문제 — audio 로 MP3 우선 재생, 2회 실패하면 speechSynthesis 로 폴백
- [Fix] iOS 재생속도 — loadedmetadata 에서 playbackRate 재지정, AbortError 는 실패로 세지 않음

## v1.1.0 — 2026-12-14

**이름 변경 — 오늘의 영어 회화 · IH → 영어스피킹**

- [Style] 앱 이름·index.html title·피클 미니앱 이름을 영어스피킹으로 통일

## v1.0.0 — 2026-12-14

**첫 배포 — 300문장 · 문제 생성기 · 즉시 검토기**

- [Feat] 6개 상황(공항·교통, 호텔·숙소, 식당·카페, 돌발·클레임, 일상·스몰토크, OPIc 기습질문) × 50문장 = 300문장 — qEn·qKo·모범 답변·vocab·tip·type·pattern
- [Feat] 문제 생성기 6,041조합 — 문장 템플릿 × 슬롯 단어 × 마무리 문장, 최근 40개 중복 회피, 한국어 조사 처리
- [Feat] 즉시 검토 — 대문자·아포스트로피·같은 단어 반복·공백·관사(a/an) 검사 + 유형별 문장 검토, 고친 문장 원클릭 반영
- [Feat] 모범 답변 3단계(듣기·단어 블록 퍼즐·표현 팁), 별표 복습장, 내 기록(레벨·마스터·최고 콤보), 답변 초안 자동 저장, 연속 학습일
- [Feat] 듣기(TTS)와 0.8x 느리게 듣기
- [Infra] shcheon/english-speaking 첫 커밋, 피클 미니앱 c9e490c5 단일 HTML
