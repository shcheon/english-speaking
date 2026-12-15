# 영어스피킹

OPIc IH를 목표로 **튜토리얼 5단계 → 단어·문장 패턴 퀴즈 → 실전처럼 답하기 → 표현 복습**을 반복하는 영어 회화 학습 웹 앱입니다.
**React + TypeScript + Vite** 로 만들어졌고, GitHub Actions 가 빌드해 GitHub Pages 에 올립니다.

- **🏠 대시보드 첫 화면** — 앱을 열면 오늘 푼 문제·연속 학습일, 복습할 표현 알림, 빠른 시작 4개(튜토리얼·단어·패턴·실전), 전체 진도(단어 72 · 패턴 45)와 함께 배우는 사람의 최근 학습이 한 화면에
- **튜토리얼 학습 5단계** — 모드(관광여행 · 느낌·경험 · OPIC 시험 · 🎵 노래) → 카테고리 → 개념 → 연습 → 실전
  - 관광여행 10상황 · 느낌·경험 3레슨 · OPIC 질문 유형 6 × 상황 6 = 36레슨 · **노래 1곡(Queen 「Bohemian Rhapsody」)**
  - 🎵 **노래 모드(v2.10.0 · v3.0.0 부터 DB 전용)** — 가사를 여섯 구간(Ballad Intro · Mama Verse · Guitar Solo / Farewell · Operatic Section · Hard Rock · Outro)으로 나눠 한 줄씩. 가사 전문은 저작권이 있어 싣지 않고 **구간마다 학습할 구절만 짧게 인용**하며, 인용한 줄마다 한국어 해석과 직접 쓴 학습 포인트가 붙습니다. **노래는 저작권 콘텐츠라 Supabase DB 에만 있고, 등록된 구글 계정(`es_allowed_users`)으로 로그인했을 때만 열립니다** — 앱 번들·저장소·미니앱에는 가사가 없습니다
  - 🎤 **내 노래 직접 추가(v3.1.0)** — 노래 카테고리 화면의 **`+ 내 노래 추가`** 를 눌러 제목·가사를 붙여넣으면, `[Intro]`·`[Verse 1]`·`[Chorus]` 같은 대괄호 줄을 구간 머리말로 삼아 **줄마다 다이얼로그 · 한글 해석 · 학습 포인트를 자동으로 만들어** 그 곡의 개념 화면으로 바로 들어갑니다. 해석은 구글 번역(실패 시 MyMemory), 못 붙인 줄은 `🔁 해석 다시` 로 채웁니다. 내 노래는 **그 사람의 저장 공간(사용자별 localStorage · 계정 로그인 시 `es_user_progress.progress.eng_custom_songs`)에만** 남고, 코드·공개 번들·기본 시드에는 다른 사람 가사를 싣지 않습니다
  - 모드 화면 아래 **🎬 영화 · 🎨 애니메이션 · 📖 동화** 메뉴 3개 — 콘텐츠 준비 중이라 `준비 중` 배지만 달고 누르면 안내만 뜸(다음 단계로 넘어가지 않음)
  - 역할명이 붙은 대화를 보며, **말풍선을 누르면 그 안에 한국어 해석 + “배울 수 있는 포인트”**가 함께 펼쳐짐 — 모든 모드·모든 대사(2,958개)에 최소 한 줄(`src/lib/line-note.ts` 가 패턴 45 → 회화 덩어리 → 단어 72 → 말투 → 문법 → 핵심 어구 순서로 채움). v3.0.0 부터 **개념 화면 아래의 ‘중요 표현·문법’ 카드는 없고**, 설명은 말풍선 안에서만 보입니다(한글 해석 15px · 학습 포인트는 파란색 `#1B64DA` 13.5px)
  - 대화 목록은 상자 안에서 스크롤(`max-height: min(52vh, 420px)`) — 노래는 처음부터 전체 가사가 보이고 Prev/Next 도 그대로. 상단은 제목·진행(왼쪽) + `▶/⏹` · `🔄`(오른쪽) 한 줄
  - 하단 단계 버튼은 `← 이전 단계 | 다음 단계 →` 한 줄 반반, 화면 아래에 붙어 늘 보임(sticky). 연습 문제도 상자 안에서 스크롤
- **앱 아이콘** — 토스 블루 그라데이션 위 흰 말풍선 + `EN`. `public/` 의 `apple-touch-icon.png`(180) · `icon-192` · `icon-512` · `favicon-32x16` · `favicon.svg` · `manifest.webmanifest` 로 홈 화면·북마크·탭에 같은 그림이 뜹니다.
- **단어 72개 · 144문항 / 문장 패턴 45개 · 135문항** — 4지선다(뜻·패턴·예문 빈칸), 맞힌 문제는 다시 출제하지 않음
- **표현 복습** — 맞힌 문제를 마지막 학습일이 오래된 순서로 다시(간격 반복)
- **실전 모드** — 모드(3개, 노래 제외) → 카테고리 → 실전(튜토리얼 실전과 같은 화면) → ① 잘한 점 ② 아쉬운 점 ③ 보완점. 실전 화면은 배지·바꾸기·`한` 버튼 없이 **영어 질문을 누르면 한글 해석이 넉넉한 간격으로 펼쳐짐**
- **구글 로그인(선택)** — 로그인하면 진도가 내 계정(Supabase)에 저장돼 다른 기기에서도 이어지고, **기록 → 👥 다른 사람 기록**에서 공유를 켠 사람의 학습 요약을 볼 수 있음(공유는 내가 끌 수 있음)
- 듣기(TTS · 대화 전체 듣기) · 별표 복습장 · 실전 기록·튜토리얼 답변(기록)

---

## 기술 스택

| 항목 | 버전·설정 |
| --- | --- |
| 프레임워크 | React 18 |
| 언어 | TypeScript 5.6 (`strict`, `noUnusedLocals`, `noUnusedParameters`) |
| 빌드 | Vite 5 (`base: '/english-speaking/'`) |
| 배포 | GitHub Actions → GitHub Pages |
| 상태 저장 | 로그인 전 `localStorage` · 구글 로그인 시 Supabase `es_user_progress` (계정별 진도) |
| 학습 콘텐츠 | Supabase `es_content_items` (단어·패턴·300문장·OPIc·튜토리얼 레슨) — 앱은 REST 로 받아 `localStorage`(`es_content_cache_v1`)에 공개 콘텐츠만 캐시 |
| 번들 | v3.0.0 에서 앱 코드 162KB · React 142KB · supabase-js 212KB 로 분리(이전 1,007KB 한 덩어리) |

부부 가계부 「리치봉봉」(`couple-budget`)과 같은 스택·같은 폴더 규칙을 씁니다.

---

## 주요 기능

### 1. 300문장 · 6개 상황

| 상황 | ID | 문장 수 |
| --- | --- | :-: |
| ✈️ 공항·교통 | `airport` | 50 |
| 🏨 호텔·숙소 | `hotel` | 50 |
| 🍽️ 식당·카페 | `food` | 50 |
| 🚨 돌발·클레임 | `trouble` | 50 |
| 💬 일상·스몰토크 | `daily` | 50 |
| 🎯 OPIc 기습질문 | `opic` | 50 |

문장 ID(`a1`~`o3`)와 내용은 이전 단일 파일 버전과 **완전히 같습니다.** 저장 기록 키도 같아서, 이미 학습한 마스터·별표·답변이 그대로 이어집니다.

문장마다 다음이 함께 들어 있습니다.

- `qEn` / `qKo` — 원어민이 실제로 던지는 기습 질문과 한국어 뜻
- `en` / `ko` — IH 답변으로 쓸 수 있는 모범 답변과 해석
- `type` — 질문 유형 5종: `req`(🙋 실전 요청) · `past`(🕰 과거 경험) · `future`(📅 미래·계획) · `feel`(💭 느낌·감정) · `now`(🌤 현재·묘사)
- `pattern` — 답변에 그대로 써먹는 핵심 문장 패턴 (예: `I'd rather ~, so could you ~`)
- `vocab` — 핵심 표현과 뜻
- `tip` — 이 상황에서 통하는 요령

### 2. 문법·문장 검토 — 3단 피드백의 바탕

답변을 제출하면 그 자리에서 오류를 짚고 ① 잘한 점 ② 아쉬운 점 ③ 보완점으로 나눠 보여 주며, 고친 문장도 함께 제안합니다.

**문법 검사 (`src/lib/grammar.ts` 의 `checkGrammar`)** — 오류/주의로 나눠 표시

- 문장 첫 글자 대문자, `i` → `I`
- 축약형 아포스트로피(`dont` → `don't`, `im` → `I'm` …)
- 같은 단어 연속 반복
- 공백 2칸 이상, 쉼표·마침표 앞 공백, 마침표 뒤 소문자 시작
- 관사 `a/an` (모음 소리 기준, `hour`·`honest`·`university` 같은 예외 처리)
- `didn't/don't + 과거형` → 동사원형, `to + 과거형` → 동사원형, `will + 과거형` → 동사원형
- `be동사 + 동사원형`, `there is + 복수명사`
- 문장 끝 구두점 누락

**문장 검토 (`reviewAnswer`)** — 문제 유형에 맞춰 봄

- 유형별 시제·표현 점검: 과거 문제엔 과거형/`yesterday`·`last week`·`ago`, 미래 문제엔 `will`·`going to`·`plan to`, 감정 문제엔 감정 표현, 요청 문제엔 `Could you ~`·`I'd like to ~`
- 길이: 6단어 미만이면 이유 붙이기, 10~40단어를 적정으로, 40단어 초과면 문장 나누기
- 연결어(`because`·`especially`·`To be honest` …) 유무
- 이 문제의 핵심 `pattern`을 답변에 썼는지

고친 문장은 모범 답변과 함께 보여 주고, 더 깊은 첨삭이 필요할 때는 **✨ 피클 정밀 첨삭** 버튼으로 Pickle 앱에 교정을 요청할 수 있습니다.

### 3. 🏠 대시보드 — 앱을 열면 처음 보이는 화면

`DashboardTab.tsx` 가 `lib/dashboard.ts` 의 `dashboardSummary()` 하나로 숫자를 받아 그립니다. 390px 폭에서 스크롤 한 번에 다 보이도록 위에서부터 쌓습니다.

| 카드 | 보여 주는 것 |
| --- | --- |
| 오늘의 현황 & 연속 학습일 | 오늘 맞힌 단어·문장 패턴 문제 + 오늘 남긴 튜토리얼 답변·실전 기록의 합, 🔥 연속 학습일 배지 |
| 장기기억 복습 알림 | 이미 맞혔지만 오늘 다시 보지 않은 문제 수(단어·패턴)와 가장 오래된 날짜 — **표현 복습 바로 시작 →** |
| 빠른 시작 | 🎓 튜토리얼 학습 · 📖 단어 퀴즈 · 🧩 문장 패턴 · 🎤 실전 모드 |
| 전체 진도 | 맞힌 단어 N/72 · 문장 패턴 N/45 진행 막대, 문장 마스터 수 |
| 함께 배우는 사람 | 구글 로그인 시 공유 사용자 1~2명의 최근 학습 한 줄(누르면 기록 → 👥 다른 사람 기록), 비로그인은 ⚙️ 설정 로그인 안내 |

### 4. 화면 구조 — 리치봉봉과 같게

상단 탭 대신, 왼쪽 위에 고정된 **☰** 로 사이드 서랍을 열어 화면을 고릅니다. 화면 왼쪽 가장자리에서 오른쪽으로 쓸어도 서랍이 열립니다.

| 서랍 칸 | 화면 | 내용 |
| --- | --- | --- |
| ① 대시보드 | 🏠 대시보드 (첫 화면) | 오늘 현황 · 연속 학습일 · 복습 알림 · 빠른 시작 4개 · 전체 진도 · 상대방 현황 |
| ② 학습 | 튜토리얼 학습 · 단어 · 문장 패턴 | 모드 → 카테고리 → 개념 → 연습 → 실전 / 단어 4지선다 / 문장 패턴 3유형 4지선다 |
| ③ 실전 | 실전 모드 | 모드 → 카테고리 → 실전 질문 → 답변 제출 → 3단 피드백 |
| ④ 복습 | 표현 복습 | 맞힌 문제를 오래된 순서로 다시 + 별표 문장 |
| ⑤ 기록 | 기록 | 요약 · 실전 기록 · 튜토리얼 답변 · 👥 다른 사람 기록 (세그먼트) |
| ⑥ 설정 | 설정 | 구글 로그인 · 내 기록 공유 · 앱 정보 |

서랍 바닥에는 **앱 소개 · 학습 방법 · 기록과 개인정보**(팝업)와 **변경이력**(`v2.9.2` 배지)이 있습니다.
**학습 방법**은 지금 구조 그대로 — 🏠 대시보드 → 🎓 튜토리얼 5단계 → 📖 단어 & 🧩 문장 패턴 → 🎤 실전 모드 3단계 → 🔁 표현 복습 → 📊 기록 & ⚙️ 설정 — 순서로 다시 썼습니다(`src/data/info.ts`).
머리에는 고정 ☰ · 앱 그림 · 앱 이름(작게) · 화면 제목 · 상태 한 줄(🔥 연속일 · 🏆 마스터)이 있습니다. 화면을 바꾸면 `.view-fade` 로 부드럽게 나타납니다.

### 5. 튜토리얼 학습 — 5단계

왼쪽 서랍 ① 학습의 **튜토리얼 학습**은 한 화면에 한 단계만 보여 주고, 위쪽 스텝퍼(`모드 > 카테고리 > 개념 > 연습 > 실전`)와 `다음 단계`로 진행합니다.

| 단계 | 내용 |
| --- | --- |
| ① 모드 | 7개 카드가 한 목록에 이어짐 — **관광여행** · **느낌·경험 말하기** · **OPIC 시험** 중 하나를 고르고, 이어지는 **🎬 영화 · 🎵 노래 · 🎨 애니메이션 · 📖 동화** 4개는 `준비 중` 배지와 점선 테두리로만 구분(누르면 “콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.” 안내만, 모드 선택·단계 이동 없음). 구분 제목·점선은 없음 |
| ② 카테고리 | 관광여행 = 여행 상황 10가지(공항·수하물 / 호텔 / 식당 / 카페 / 길 찾기 / 쇼핑 / 투어 / 택시 / 응급·약국 / 스몰토크) · 느낌·경험 = **감정 흐름 · 아쉬움 · 주제 전환** 3가지 · OPIC = 질문 유형 6(묘사·루틴·과거·비교·롤플레이·돌발) × 상황 6(주거·카페·여가·여행·테크·건강) |
| ③ 개념 | 상황 SVG 배경 위에 **카카오톡처럼** 대화를 말풍선으로 — 상대는 왼쪽 회색, **나는 오른쪽 파란 말풍선**, 말풍선 위에 이름 한 줄(태그 없음). **한 대사씩** Prev/Next(`1 / 6`), **▶ 전체 듣기**로 한 대사씩 자동 재생(⏹ 정지), **말풍선을 누르면 그 말풍선 안에만 한국어**(오른쪽 아래 `한` 표시 · 다시 누르면 접힘 · `role="button"`·`aria-expanded`), **전체 한국어 보기** 토글(전체를 누르거나 Prev/Next·전체 듣기·🔄 로 넘기면 말풍선별 상태는 초기화), 대사마다 🔊, **🔄 다른 대화로 바꾸기**로 개념·연습·실전을 통째로 바꿈(지금 세트를 뺀 나머지 중 **무작위**, 대화 개수는 보이지 않음). 마지막 대사까지 보면 **중요 표현·문법** 설명이 열림 |
| ④ 연습 | 방금 배운 표현·패턴·시제·관사를 묻는 **객관식 3문항** — 고르면 즉시 정오와 한 줄 해설 |
| ⑤ 실전 | 배운 표현으로 답하는 응용 질문(오른쪽 위 🔊 아이콘으로 듣기 · 한 아이콘으로 한국어 보기) → 🌐 **한→영 단어·표현 도우미**(구글 번역으로 영어를 찾아 답변에 넣기) → 주관식 답변 제출 → **질문 · 내 답변 · 모드/카테고리 · 날짜**를 `eng_tutorial_log` 에 저장. 답변 카드 위 여백을 줄여(`.course-card.is-exam`) 질문·도구를 위로 붙였습니다. 저장한 답변은 **기록 → 튜토리얼 답변**에서 보고 지웁니다. `✨ 피클에게 AI 검토받기`(`prompt:` 링크) |

- 준비 중 메뉴 4개는 `src/data/tutorial.ts` 의 `TUTORIAL_SOON_MODES`·`TUTORIAL_SOON_NOTE` 에 있고, 모드 선택 화면의 같은 그리드(`.mode-cards`)에 이어 붙습니다. 실전 모드(ExamTab)의 모드 선택에는 넣지 않았습니다.
- 콘텐츠는 `src/data/tutorial.ts`(타입·모드·카테고리) · `tutorial-tour.ts`(관광 10) · `tutorial-feel.ts`(느낌·경험 3) · `tutorial-opic.ts`(유형 6 × 상황 6)에 나뉘어 있고, 다른 대화 세트는 `tutorial-tour-variants.ts` · `tutorial-feel-variants.ts` · `tutorial-opic-variants.ts` 에 있습니다. 레슨마다 **대화 10세트**(관광 100 · 느낌·경험 30 · OPIC 36조합 × 10 = 360, 합계 490세트)라서 같은 레슨도 대화·표현·연습·실전 질문이 다릅니다. 추가 세트는 `tutorial-tour-more.ts` · `tutorial-feel-more.ts` · `tutorial-opic-more.ts` 에 있습니다.
- 배경 그림은 `components/SceneArt.tsx` 의 자체 SVG 라 바깥 파일·네트워크 없이 그려집니다.

### 6. 단어 · 문장 패턴 — 4지선다 퀴즈

| 화면 | 유형 | 문제 수 |
| --- | --- | --- |
| **단어** | ① 영단어 → 뜻 고르기 ② 예문 빈칸에 들어갈 단어 | 72단어 × 2 = **144문항** |
| **문장 패턴** | ① 한글 뜻 → 영어 패턴 ② 영어 패턴 → 한글 뜻 ③ 예문 빈칸에 들어갈 표현 | 45패턴 × 3 = **135문항** |

- 필터 — 단어는 `전체 / OPIc 빈출 / 일상·여행 필수`, 문장 패턴은 `전체 / 관광·여행 / 일상·회화 / OPIc`.
- 고르면 즉시 정답·오답과 **상세 해설**(품사·발음기호·예문 + 해석·패턴 포인트), 🔊 발음·예문 듣기.
- 보기는 같은 풀의 다른 항목에서 해시 기반으로 골라, 같은 문제는 늘 같은 순서로 나옵니다(정답 위치 고정 없음).
- **한 번 맞힌 문제는 다시 출제하지 않습니다** — 문항 id + 맞힌 시각(`masteredAt`)·마지막 학습 시각(`lastReviewedAt`)을 `eng_word_q_*` · `eng_pattern_q_*` 에 남깁니다. 틀린 문제는 이번 판 뒤로 보내 다시 만나게 하고, 모두 맞히면 `모든 문제를 마스터했어요` + 초기화 버튼이 나옵니다.

### 6-1. 표현 복습 — 오래된 문제부터

- 서랍 ③ 복습 → **표현 복습**은 **이미 맞힌 단어·문장 패턴 문제만** 다시 냅니다.
- 순서는 `lastReviewedAt` 오름차순 — **가장 오래 전에 본 문제부터**. 카드에 `마지막 학습일: YYYY-MM-DD` 가 함께 보입니다.
- 복습에서 다시 맞히면 `lastReviewedAt` 이 지금으로 갱신되어 다음 복습에서는 뒤쪽 순번이 됩니다(단기기억 → 장기기억).
- 맞힌 문제가 없으면 안내와 함께 `단어 풀러 가기` · `문장 패턴 풀러 가기` 버튼이 나옵니다.
- 같은 화면의 **별표 문장** 탭에서 실전 모드에서 ★로 담은 300문장을 다시 연습할 수 있습니다.
- **기록** — 요약 / 실전 기록 / 튜토리얼 답변 / 👥 다른 사람 기록 세그먼트. 요약에는 레벨, 약점, **내 기록 공유 스위치**, **맞힌 단어·문장 패턴 목록(맞힌 날짜 포함)**, 상황별 진행률, 초기화가 있습니다.

### 7. 실전 모드 — 출제 · 제출 · 3단 피드백

시험처럼 한 문제만 놓고 답하는 화면입니다. 학습 도구(단어 퍼즐·개념 설명)는 이 화면에 두지 않습니다.
맨 위 **트랙 칩**에서 **일상·여행**(5개 상황)과 **OPIc 시험**(7개 유형 묶음 × 3문항)을 바꿔 출제합니다. 채점·실전 기록·약점 분석은 두 트랙이 함께 씁니다.

1. **상황 선택** — 위쪽 칩에서 상황을 고르면 그 상황에서 아직 마스터하지 않은 질문이 하나 출제됩니다. `다른 질문`으로 다시 뽑을 수 있고, 복습장의 `연습하기`로 들어오면 그 문장이 그대로 뜹니다(뱃지·안내가 '복습장에서 가져온 문장'으로 바뀝니다).
2. **질문** — 영어 질문과 🔊 질문 듣기 · 🐢 0.8x 만 있습니다. 한글 뜻과 모범 답변은 제출 전에는 보이지 않습니다.
3. **답변 제출** — 주관식 입력칸에 답을 적고 `답변 제출`. 적는 동안에도 `eng_exam_ans_<문장ID>` 에 저장됩니다.
4. **채점** — 기존 `checkGrammar` · `reviewAnswer` 를 돌려 세 묶음으로 나눠 보여 줍니다.
   - **① 잘한 점** — 답한 길이, 문법 오류 없음, 질문 핵심어 반영, 유형에 맞는 시제·표현, 연결어 사용, 모범 패턴 활용
   - **② 아쉬운 점** — 철자·시제·관사·구두점, 질문 핵심어 누락, 짧은 답변(8단어 미만), 연결어 없음, 유형별 시제 어긋남
   - **③ 보완점** — 고친 문장, 핵심 패턴, 이유를 붙이는 틀, 모범 답변에서 가져올 동사·형용사, 핵심 표현(vocab)
5. **모범 답변과 비교** — 제출 뒤에야 모범 답변(en·ko)과 🔊 듣기가 열립니다. `★ 복습장에 담기`·`다시 쓰기`·`다음 질문`·`✨ 피클 정밀 첨삭`으로 이어집니다.
6. **실전 기록** — 제출할 때마다 답변·피드백·모범 답변이 `eng_exam_log` 에 최근 40건까지 쌓입니다. 사이드 메뉴(☰) → **기록** → `실전 기록` 세그먼트에서 다시 펼쳐 보고, 한 건씩 지울 수 있습니다. 실전에서 답한 문장은 마스터·연속 학습일에도 반영됩니다.

**입력 도우미**

- 🎙 **말해서 적기** — `SpeechRecognition`/`webkitSpeechRecognition` 이 있는 브라우저(사파리 등)에서 영어로 말하면 답변칸에 바로 적힙니다. 피클 미니앱 웹뷰처럼 마이크가 막힌 환경에서는 버튼 대신 짧은 안내만 보입니다.
- ⏱ **제한 시간** — `타이머 끔 → 45초 → 60초` 순환. 문항이 바뀌면 새로 시작하고, 0초가 되면 한 번만 알려 주며 제출은 그대로 할 수 있습니다.

### 8. 자주 틀리는 약점

- 실전 피드백에서 걸린 유형을 태그(시제 · 관사 · 철자·축약 · 문장 형식 · 단문 · 구체성 · 질문 의도 · 핵심 표현)로 남기고, **기록 → 자주 틀리는 약점**에 많은 순으로 4개까지 보여 줍니다.
- 태그를 누르면 그 약점을 바로 연습할 곳으로 이동합니다 — 시제는 학습 모드의 과거시제 코스 2단계, 단문은 취미 코스, 질문 의도는 실전 모드처럼 연결되어 있습니다.

### 9. 듣기 (TTS)

- Pickle 앱의 미니앱으로 열 때는 미니앱 백엔드(`api/tts`)가 실제 영어 MP3를 만들어 `<audio>`로 재생합니다. 아이폰(WKWebView)에서는 `speechSynthesis`가 무음인 경우가 많아 이 경로를 먼저 씁니다.
- 백엔드가 없는 정적 웹(GitHub Pages)에서는 브라우저의 Web Speech API(`speechSynthesis`)로 자동 폴백합니다.
- 어느 쪽이든 영어 음성을 우선 선택하고, 1.0x / 0.8x 속도를 지원합니다.

---

## 저장 구조

로그인하지 않으면 **브라우저 `localStorage`** 에만 저장합니다. 사이드 서랍 → **⚙️ 설정** 에서 **구글 로그인**을 하면 같은 기록이 사용자별 칸(`u_<uuid>_…`)에 나뉘어 쓰이고, 바뀔 때마다 Supabase `es_user_progress` 한 줄(`progress`·`stats` jsonb)에 올라가 기기를 바꿔도 이어집니다. 처음 로그인할 때는 이 기기의 기록을 그 계정으로 한 번 복사합니다(비로그인 기록은 지우지 않음 — 로그아웃하면 그대로 다시 보입니다).

| 키 | 내용 |
| --- | --- |
| `eng_done_<문장ID>` | 마스터 완료 표시 (`1`) |
| `eng_star_<문장ID>` | 별표 표시 (`1`) |
| `eng_ans_<문장ID>` | 내가 쓴 답변 |
| `eng_feedback_<문장ID>` | 피클 교정 노트 |
| `eng_draft_id` / `eng_draft_q` / `eng_draft_a` | 마지막으로 쓰던 답변 초안 |
| `eng_streak` / `eng_last_date` | 연속 학습 일수와 마지막 학습 날짜 |
| `eng_best_combo` | 단어 퍼즐 최고 콤보 |
| `eng_exam_ans_<문장ID>` | 실전 모드에서 그 문항에 마지막으로 낸 답 |
| `eng_exam_log` | 실전 제출 기록 — 답변·3단 피드백·약점 태그·모범 답변 (최대 40건, JSON) |
| `eng_word_q_<문항ID>` | 단어 퀴즈에서 맞힌 문제 — `{masteredAt, lastReviewedAt}` (문항ID `w-…​#meaning` / `#blank`) |
| `eng_pattern_q_<문항ID>` | 문장 패턴 퀴즈에서 맞힌 문제 — `{masteredAt, lastReviewedAt}` |
| `eng_tutorial_log` | 튜토리얼 5단계 실전 답변 — 질문·답변·모드/카테고리·시각 (최대 60건, JSON) |

마지막으로 보던 화면은 `sessionStorage`의 `eng_tab`에 남습니다.
이전 버전에서 만들었던 생성 문제 키(`eng_gen_saved`·`eng_gen_recent`)는 더 읽지 않으며, 학습 기록 초기화에서 함께 지워집니다.
`기록 → 요약 → 학습 기록 초기화`는 위 `eng_*` 학습 기록(실전 기록·튜토리얼 답변·단어/문장 패턴 퀴즈 기록 포함)을 지웁니다. 단어·문장 패턴 화면의 `맞힌 … 초기화`는 그 종류만 지웁니다.

---

## 구글 로그인 · 다른 사람 기록

사이드 서랍 → **⚙️ 설정** 의 **계정** 칸에서 구글 로그인을 합니다. 로그인하지 않아도 학습 기능은 모두 그대로 동작하고, 기록만 이 기기에 남습니다.

| 상태 | 진도 저장 | 기록 → 👥 다른 사람 기록 |
| --- | --- | --- |
| 로그인 전 | 이 브라우저 `localStorage` | 로그인 안내와 Google로 로그인 단추 |
| 로그인 후 | 이 브라우저의 사용자별 칸(`u_<uuid>_…`) + Supabase `es_user_progress` (기록이 바뀌면 0.7초 모아 upsert, 페이지를 닫을 때 남은 것까지) | 공유를 켠 사람의 요약·최근 답변 |
| 내 기록 공유 끔 | 그대로 | 내 줄은 목록에 나오지 않음 |

- 로그인 처음 한 번은 이 기기에 쌓인 기록을 그 계정으로 복사합니다. 로그아웃하면 비로그인 기록으로 돌아갑니다.
- 다른 사람에게 보이는 값은 이름·이메일·학습 요약(맞힌 단어·패턴, 튜토리얼·실전 답변 수, 연속 학습일, 레벨)과 최근 답변 몇 개입니다.

### Supabase 준비 (저장소 주인, 한 번만)

1. **표 만들기** — [Supabase SQL Editor](https://supabase.com/dashboard/project/kerajdixknoosmqlbmgi/sql/new) 에 `supabase/english_speaking.sql` 내용 전체를 붙여 넣고 **RUN**.
   `es_user_progress` 표와 RLS(본인 행 CRUD, 로그인 사용자는 `share_enabled = true` 행 SELECT), `updated_at` 트리거가 만들어집니다. 다시 실행해도 안전합니다.
2. **돌아올 주소 등록** — [Authentication → URL Configuration](https://supabase.com/dashboard/project/kerajdixknoosmqlbmgi/auth/url-configuration) 의 **Redirect URLs** 에 `https://shcheon.github.io/english-speaking/` 를 추가.
   (로컬 미리보기는 `http://localhost:5175/english-speaking/` 도 추가)
3. **Google 제공자** — [Authentication → Providers](https://supabase.com/dashboard/project/kerajdixknoosmqlbmgi/auth/providers) 의 Google 이 켜져 있어야 합니다(리치봉봉에서 이미 켜 두었다면 그대로).

### 학습 콘텐츠 DB 준비 (v3.0.0 · 한 번만)

v3.0.0 부터 단어 72 · 문장 패턴 45 · 300문장 · OPIc 21 · 튜토리얼 레슨 50(대화 490세트)은 **앱 번들이 아니라 Supabase 표**에 있습니다.
아래 순서로 SQL Editor 에서 실행하세요. (같은 파일을 다시 실행해도 안전합니다 — `if not exists` / `on conflict do update`)

1. **표·권한·등록 계정** — `supabase/content_schema.sql`
   `es_content_items`(콘텐츠) · `es_allowed_users`(비공개 콘텐츠를 볼 수 있는 구글 계정) 표, RLS(공개 행은 누구나, `is_private = true` 행은 등록된 계정만), 확인 함수 `es_is_allowed()`, `thrkfl00@gmail.com` 시드.
2. **공개 콘텐츠 53행** — `supabase/seed_content_1.sql` → `seed_content_2.sql` → `seed_content_3.sql`
3. **노래 1행(비공개)** — `supabase/seed_content_private.sql`
   저작권 콘텐츠라 저장소에는 올리지 않습니다. `node scripts/build-seed-sql.mjs` 로 `content/` 원본에서 다시 만들 수 있습니다.

표가 비어 있으면 앱은 빈 화면 대신 **“학습 콘텐츠를 불러오지 못했어요”** 안내와 ‘다시 불러오기’·‘⚙️ 설정 열기’를 보여 줍니다.
등록 계정을 늘리려면 `es_allowed_users` 에 이메일 한 줄을 넣으면 됩니다(예: 세린 님 계정).

접속 정보는 `src/lib/supabase.ts` 의 기본값(리치봉봉과 같은 commonDB 의 URL·publishable key)을 쓰고, `.env` 에 `VITE_SUPABASE_URL` · `VITE_SUPABASE_ANON_KEY` 가 있으면 그 값을 먼저 씁니다.
표가 아직 없으면 계정 칸과 기록 → 요약에 “아직 계정 저장 표가 없어요. Supabase SQL Editor 에서 supabase/english_speaking.sql 을 실행해 주세요.” 가 보입니다.

---

## 실행·빌드

```bash
npm install
npm run dev       # http://localhost:5175/english-speaking/
npm run build     # tsc && vite build  → dist/
npm run preview   # 빌드 결과 확인
```

`vite.config.ts` 의 `base` 가 `/english-speaking/` 로 고정되어 있어, 빌드한 `dist/` 는
`https://shcheon.github.io/english-speaking/` 경로에서 그대로 동작합니다.

### 배포

`main` 브랜치에 푸시하면 빌드·배포 워크플로가 `tsc && vite build` 로 `dist/` 를 만들고 GitHub Pages 에 올립니다.
워크플로 내용은 **`ci/github-pages-deploy.yml`** 에 들어 있습니다.

워크플로 원본은 `ci/github-pages-deploy.yml` 이고, 저장소의 `.github/workflows/deploy.yml` 이 같은 내용으로 들어 있어 `main` 푸시마다 자동으로 배포됩니다. (Pages Source 는 **GitHub Actions**)

- 저장소가 **SHA-256 객체 형식**이라 워크플로가 `git init --object-format=sha256` 로 체크아웃합니다.
- `base` 가 `/english-speaking/` 이므로 `https://shcheon.github.io/english-speaking/` 에서 바로 동작합니다.

### 참고

- 외부 CDN·폰트·API를 쓰지 않습니다. 인터넷이 없어도 열립니다(음성은 기기 TTS 사용, 미니앱에서는 MP3).
- **✨ 피클 정밀 첨삭** 버튼은 Pickle 앱의 미니앱에서 열 때만 동작하는 `prompt:` 링크입니다. 일반 브라우저에서 열면 아무 일도 하지 않으니, 그때는 위의 즉시 검토 기능을 쓰세요.
- 다크 모드(`prefers-color-scheme`)를 지원합니다.

---

## 파일 구조

```
english-speaking/
├── index.html                  # Vite 진입점 (React 마운트) + 아이콘·매니페스트 링크
├── vite.config.ts              # base: '/english-speaking/'
├── public/                     # apple-touch-icon·icon-192/512·favicon-32/16·favicon.svg·manifest.webmanifest·changelog.json
├── scripts/make-icons.py       # 앱 아이콘 PNG 다시 만들기 (python3 scripts/make-icons.py)
├── tsconfig.json               # strict TypeScript 설정
├── ci/github-pages-deploy.yml  # Pages 배포 워크플로 (`.github/workflows/deploy.yml` 로 복사해 활성화)
├── supabase/english_speaking.sql # es_user_progress 표 + RLS 정책 (Supabase SQL Editor 에서 실행)
├── supabase/content_schema.sql  # es_content_items · es_allowed_users 표 + RLS (v3.0.0)
├── supabase/seed_content_1~3.sql # 공개 학습 콘텐츠 seed (v3.0.0 · build-seed-sql.mjs 가 생성)
├── content/                     # seed 원본 (단어·패턴·300문장·레슨) — 앱 번들에는 들어가지 않음
├── content/private/             # 노래 가사 원본 — 저작권 때문에 .gitignore (DB 에만)
└── src/
    ├── main.tsx                # ReactDOM 마운트
    ├── App.tsx                 # 화면 상태·이벤트 (화면 전환, 튜토리얼 5단계, 실전, 기록)
    ├── index.css               # 디자인 토큰(라이트/다크) + 컴포넌트 스타일
    ├── data/
    │   ├── contentStore.ts     # (lib) DB 에서 콘텐츠 받기·캐시·노래 잠금 상태
    │   ├── lessons.ts          # 레슨 보관함 — DB 에서 받은 레슨을 모드별로 채운다
    │   ├── situations.ts       # 300문장은 DB 에서 (situations.ts 는 빈 그릇)
    │   ├── tutorial.ts         # 튜토리얼 5단계 타입·모드·카테고리
    │   ├── tutorial-tour.ts    # 관광여행 10상황 대화·해설·퀴즈
    │   ├── tutorial-feel.ts    # 느낌·경험 말하기 3레슨
    │   ├── tutorial-opic.ts    # OPIC 질문 유형 6 × 상황 6 = 36레슨
    │   ├── words.ts            # 단어 72개 (OPIc 빈출 · 일상·여행)
    │   ├── patterns.ts         # 문장 패턴 45개
    │   ├── opic.ts            # OPIc 출제 유형 7묶음 × 3문항 (실전 트랙)
    │   ├── changelog.ts        # 변경이력 (CHANGELOG.md · public/changelog.json 과 같은 내용)
    │   └── info.ts             # 앱 소개 · 학습 방법 · 기록과 개인정보
    ├── lib/
    │   ├── types.ts            # 문장·피드백·검토 결과 타입
    │   ├── items.ts            # ALL_ITEMS · typeLabel · TYPE_LABELS
    │   ├── grammar.ts          # checkGrammar, reviewAnswer
    │   ├── storage.ts          # localStorage/sessionStorage 키 일체 + 사용자별 칸·계정과 주고받는 progress/stats
    │   ├── quiz.ts             # 단어·문장 패턴 4지선다 문제 생성·맞힌 문제 관리
    │   ├── useQuiz.ts          # 학습/복습 문제 풀이 상태 (오래된 순 복습 포함)
    │   ├── supabase.ts         # Supabase client (commonDB) · 구글 로그인 redirect 주소
    │   ├── cloud.ts            # 구글 로그인·계정별 진도 upsert·다른 사람 기록 (가짜 백엔드 교체 가능)
    │   ├── exam.ts             # 실전 채점·약점 태그
    │   └── tts.ts              # api/tts MP3 → speechSynthesis 폴백
    └── components/
        ├── Header.tsx          # 고정 ☰ · 앱 그림 · 화면 제목 · 상태 한 줄
        ├── SidePanel.tsx       # 사이드 서랍 — ① 대시보드 ② 학습 ③ 실전 ④ 복습 ⑤ 기록 ⑥ 설정 + 안내·변경이력
        ├── DashboardTab.tsx    # 🏠 대시보드 — 오늘 현황·복습 알림·빠른 시작·전체 진도·상대방 현황
        ├── AccountBox.tsx      # 구글 로그인/로그아웃 · 프로필 · 공유 상태
        ├── LoadingScreen.tsx   # 첫 그림 전 부트 화면
        ├── ChangelogDialog.tsx # 변경이력 팝업
        ├── InfoDialog.tsx      # 앱 소개·학습 방법·기록과 개인정보 팝업
        ├── TutorialTab.tsx     # 튜토리얼 5단계 (모드·카테고리·개념·연습·실전)
        ├── SceneArt.tsx        # 상황 배경 SVG 일러스트
        ├── WordsTab.tsx        # 단어 4지선다
        ├── PatternsTab.tsx     # 문장 패턴 4지선다
        ├── QuizCard.tsx        # 단어·패턴·복습 공용 4지선다 카드
        ├── ExamTab.tsx         # 실전 모드 — 질문 · 답변 제출 · 3단 피드백
        ├── ExamLogTab.tsx      # 실전 기록 (기록 안에서)
        ├── ReviewTab.tsx       # 표현 복습 + 별표 문장
        ├── StatsTab.tsx        # 기록 (요약·실전 기록·튜토리얼 답변·다른 사람 기록) + 내 기록 공유 스위치
        ├── OthersTab.tsx       # 기록 → 👥 다른 사람 기록 (공유한 사람 요약·최근 답변)
        └── Toast.tsx           # 하단 알림
```

- 데이터(`src/data`)와 순수 로직(`src/lib`)은 화면과 분리되어 있어 그대로 테스트할 수 있습니다.
- 화면 상태는 `App.tsx` 한 곳에서 관리하고, 각 탭은 표시만 담당합니다.

### 문장 추가·수정

`src/data/situations.ts` 의 해당 상황 `items`에 같은 형식의 객체를 하나 더 넣으면 됩니다. 문장을 넣으면 복습장·기록·실전 모드에 함께 잡히고, OPIc 시험 트랙 문항은 `src/data/opic.ts` 에서 같은 형식으로 더하면 됩니다.
