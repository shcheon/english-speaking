# 영어스피킹

OPIc IH를 목표로 **튜토리얼 학습 → 표현학습 → 실전 모드 → 표현 복습**을 반복하는 영어 회화 학습 웹 앱입니다.
**React 18 + TypeScript + Vite**로 만들었고, `main`에 푸시하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다.

- 배포 주소: <https://shcheon.github.io/english-speaking/>
- 현재 버전: **v3.6.40** (버전별 기록은 [CHANGELOG.md](CHANGELOG.md), 앱 안에서는 사이드 메뉴 → 서비스 소개 → 변경이력)
- 한 번 열어 본 뒤에는 **오프라인에서도 열립니다**(서비스 워커 캐시). AI 검토·AI 자동생성·로그인·동기화는 인터넷이 필요합니다.

## 화면 구성

왼쪽 위 **☰** 사이드 메뉴에서 화면을 고릅니다.

| 메뉴 | 내용 |
| --- | --- |
| 🏠 대시보드 | 오늘 푼 문제·연속 학습일, 복습할 표현 알림, 메뉴별 진도 리스트(튜토리얼 학습·표현학습은 푼 개수·%·프로그레스바, 실전 모드는 답변 개수). 줄을 누르면 그 메뉴로 바로 이동 |
| 🎓 튜토리얼 학습 | 유형 → 카테고리 → 다이얼로그 → 연습 4단계 |
| 📖 표현학습 | 단어 / 문장 패턴 탭을 오가는 4지선다 퀴즈 |
| 🎤 실전 모드 | 유형(생활영어 · OPIC 시험) → 카테고리 → 실전 답변 |
| 🔁 표현 복습 | 이미 맞힌 단어·문장 패턴을 오래된 순서로 다시 출제(간격 반복) |
| 📊 기록 | 학습 진행율, 맞힌 단어·문장 패턴·실전 답변 개수와 목록, 다른 사람 기록 |
| ⚙️ 설정 | 구글 로그인, 내 기록 공유, 화면 모드, AI 연결, 영어 음성 안내 |

사이드 메뉴 바닥의 **서비스 소개**에서 앱 소개·학습 방법·기록과 개인정보·변경이력을 팝업 탭으로 봅니다.

## 주요 기능

### 튜토리얼 학습 — 4단계

유형은 **생활영어 · OPIC 시험 · 🎵 노래 · 🎬 영화 · 🎨 애니메이션 · 📖 동화** 여섯 가지입니다.

1. **유형** — 1열 리스트로 고릅니다.
2. **카테고리** — 생활영어(관광 10상황 + 느낌·경험 3흐름), 영화 5장르, 애니메이션 5장면, 동화 6편 등. 카테고리마다 푼 다이얼로그/전체 개수가 보입니다. **OPIC 시험은 카테고리 선택 없이 배경 설문 → 시험 세트**로 바로 이어집니다.
3. **다이얼로그** — 카카오톡형 말풍선 대화. 말풍선을 누르면 한국어 해석과 “배울 수 있는 포인트”가 펼쳐지고, ▶ 전체 듣기, 🔄 다른 대화로 바꾸기를 쓸 수 있습니다.
4. **연습** — 객관식을 **한 문제씩** 풀고, 답을 고르면 해설이 팝업으로 뜹니다. 팝업을 닫거나 다음 문제 버튼을 누르면 다음 문제로 넘어갑니다. 일반 레슨은 5문항, **OPIc 시험 세트는 다이얼로그 기반 20문항**입니다. 끝까지 마치면 그 레슨이 학습 완료로 저장됩니다.

카테고리 화면 오른쪽 아래 **+** 에서 새 카테고리 만들기, 이 카테고리에 다이얼로그 추가, ✨ AI 자동생성을 쓸 수 있습니다(OPIc은 AI 자동생성만). 내가 넣은 노래·다이얼로그는 내 저장 공간에만 남고, 등록된 구글 계정끼리는 공유 목록에도 함께 보입니다. 노래 원곡(Queen 「Bohemian Rhapsody」)은 저작권 콘텐츠라 Supabase DB에만 있고 등록된 계정으로 로그인했을 때만 열립니다.

### OPIc 시험 — 배경 설문 기반

실제 OPIc처럼 **배경 설문(Part 1~4) + 난이도(자가 평가 1~6)** 를 먼저 정합니다. 설문은 한글/English로 전환해 볼 수 있고, 답은 기기에 저장되며 로그인하면 계정에도 저장됩니다.

- **출제 순서** — Q1 자기소개 → 설문 주제 콤보 2개(묘사·루틴·과거 경험) → 돌발 주제 콤보 → 롤플레이(질문하기·문제 해결·관련 경험) → 비교·변화 → 사회 이슈
- **문항 수** — 난이도 1~2는 12문항, 3~6은 15문항
- **난이도별 수준** — 1~2는 짧고 쉬운 질문에 2~3문장 답변, 3~4는 IM2~IH 수준, 5~6은 이유·대조·의견을 묻는 후속 질문과 확장 답변
- **튜토리얼** — 면접관(Ava) 질문과 예시 답변이 번갈아 나오는 다이얼로그로 보고, 연습은 그 다이얼로그의 핵심 표현·답변 구조·문제 유형을 뽑은 20문항입니다.
- **실전** — 같은 세트를 직접 답합니다. 문항별·전체 경과 시간과 남은 시간(40분 기준)이 1초 단위로 표시됩니다.
- 다이얼로그·실전 모두 **시작할 때마다 최신 배경 설문을 기준으로 다시 출제**됩니다.

### 표현학습 · 표현 복습

- **단어 262개 · 문장 패턴 164개** — 뜻 고르기, 예문 빈칸 등 4지선다. 답을 고르면 해설이 팝업으로 뜨고, 닫거나 다음 문제 버튼을 누르면 다음 문제가 나옵니다. 한 번 맞힌 문제는 다시 출제하지 않습니다.
- **표현 복습** — 맞힌 문제를 마지막 학습일이 오래된 순서로 다시 냅니다.

### 실전 모드

유형은 **생활영어 · OPIC 시험 두 개**만 있고, 둘 다 튜토리얼 학습처럼 1열 리스트로 고릅니다. 생활영어 카테고리 항목도 1열 리스트입니다.

- 질문에 주관식으로 답해 제출하면 기록에 남습니다. 지난 답변은 기록 화면 상단 **실전 답변** 카드를 누르면 질문과 함께 볼 수 있습니다.
- **✨ AI에게 검토 받기**를 누르면 고른 AI가 잘한 점 · 못한 점 · 보완점과 자연스러운 수정 문장을 써 줍니다.
- 입력 도우미: 🎙 말해서 적기(음성 인식 지원 브라우저), ⏱ 제한 시간, 🌐 한→영 단어·표현 도우미.

### AI 연결 · AI 자동생성

⚙️ 설정 → **AI 연결**에서 **Codex · Claude · Gemini** 중 쓸 AI를 고르고 그 AI의 API 키·모델만 넣습니다. 키는 **이 기기 브라우저에만** 저장되고 계정·DB·git에는 올라가지 않습니다(기기마다 따로 넣어야 합니다).

- **AI 검토** — 실전 답변을 고른 AI로 검토합니다.
- **AI 자동생성** — 카테고리 화면 + → ✨ AI 자동생성. 그 카테고리에 이미 있는 스크립트와 겹치지 않는 새 다이얼로그를 대사·한글 번역·해설·연습문제까지 만들어 추가합니다.
  - 생활영어 등 일반 유형: 카테고리와 만들 개수(1~5)를 지정합니다.
  - **OPIc: 한 번에 1세트만** 만듭니다. 배경 설문·난이도를 프롬프트에 넣어 실제 시험 순서대로 질문·답변 세트를 만들고, 무료 모델 분량을 고려해 연습문제는 5개만 만듭니다.

### 기록

상단 탭바 없이 요약 화면으로 바로 열립니다.

- 상단 카드: **맞힌 단어 · 맞힌 문장 패턴 · 실전 답변 개수** — 누르면 검색창이 있는 팝업으로 전체 목록을 봅니다(실전 답변은 질문과 내 답변).
- **학습 진행율** — 유형별로 접었다 펼치면 카테고리별 다이얼로그 진행율이 프로그레스바로 보입니다.
- **👥 다른 사람 기록** — 공유를 켠 사람의 학습 요약·최근 답변.
- 맨 아래 **학습 기록 초기화** — 팝업에서 지울 항목을 체크해 고른 것만 초기화합니다.

기록 화면 수치는 실제 학습 데이터와 바로 연동됩니다. 기기에 저장된 기록을 보여 주고, 로그인하면 서버 기록과도 맞춥니다.

### 그 밖

- **오프라인 모드** — 한 번 열어 본 화면 파일을 기기에 저장해 인터넷 없이도 열립니다. 오프라인이면 화면 위에 안내 바가 뜨고, 학습 콘텐츠·진도는 기기에 저장된 내용으로 봅니다. 저작권 콘텐츠(노래 가사)는 기기에 저장하지 않아 오프라인에서 안 보일 수 있습니다.
- **화면 모드** — 라이트/다크를 설정에서 고르고 기기에 저장합니다.
- **듣기(TTS)** — 브라우저 음성으로 재생합니다. 아이폰 고음질 영어 음성 받는 법은 설정 → 영어 음성에 안내가 있습니다.
- **앱 아이콘·매니페스트** — 홈 화면에 추가해 앱처럼 쓸 수 있습니다.

## 저장 구조

로그인은 선택입니다.

| 상태 | 저장 위치 |
| --- | --- |
| 로그인 전 | 이 기기 브라우저 `localStorage` |
| 구글 로그인 후 | 기기의 사용자별 칸 + Supabase `es_user_progress` 한 줄(`progress`·`stats` jsonb). 바뀔 때마다 계정에 저장돼 다른 기기에서도 이어짐 |

- 처음 로그인하면 이 기기에 쌓인 기록을 그 계정으로 한 번 옮깁니다. 로그아웃하면 비로그인 기록으로 돌아갑니다.
- **OPIc 배경 설문**은 기기에 저장하고, 로그인·온라인이면 계정 기록(`progress.eng_opic_survey`)에도 함께 저장합니다. 오프라인에서 바꾼 설문은 연결이 돌아올 때 올립니다.
- **내 노래·다이얼로그**는 사용자별 저장 공간에 남고, 로그인 시 계정 기록에도 실립니다. 등록 계정끼리 공유는 `es_shared_songs` 표를 씁니다.
- **AI 키**는 기기에만 저장합니다.
- 다른 사람에게 보이는 것은 이름·이메일·학습 요약과 최근 답변 몇 개뿐이고, 설정의 **내 기록 공유**를 끄면 아무도 볼 수 없습니다.

학습 콘텐츠(단어·문장 패턴·300문장·튜토리얼 레슨 등)는 앱 번들이 아니라 Supabase `es_content_items` 표에 있습니다. 앱은 REST로 받아 공개 콘텐츠만 기기에 캐시(`es_content_cache_v1`)하고, 비공개(노래) 콘텐츠는 등록된 계정으로 로그인했을 때만 서버가 내려 줍니다.

## 기술 스택

| 항목 | 설정 |
| --- | --- |
| 프레임워크 | React 18 |
| 언어 | TypeScript 5.6 (`strict`, `noUnusedLocals`, `noUnusedParameters`) |
| 빌드 | Vite 5 (`base: '/english-speaking/'`, 개발 서버 포트 5175) |
| 배포 | GitHub Actions → GitHub Pages |
| 백엔드 | Supabase (구글 로그인, 계정별 진도, 학습 콘텐츠, 등록 계정 공유) |

## 실행·빌드

```bash
npm install
npm run dev         # http://localhost:5175/english-speaking/
npm run typecheck   # tsc --noEmit
npm run build       # tsc && vite build → dist/
npm run preview     # 빌드 결과 확인
```

`main`에 푸시하면 `.github/workflows/deploy.yml`이 타입 검사와 빌드를 거쳐 GitHub Pages에 배포합니다. 이 저장소는 SHA-256 객체 형식이라 워크플로가 `git init --object-format=sha256`로 체크아웃합니다.

## Supabase 준비 (저장소 주인, 한 번만)

[Supabase SQL Editor](https://supabase.com/dashboard/project/kerajdixknoosmqlbmgi/sql/new)에서 아래 파일들을 실행합니다. 같은 파일을 다시 실행해도 안전하게(`if not exists` / `on conflict do update`) 작성돼 있습니다.

1. `supabase/english_speaking.sql` — `es_user_progress` 표와 RLS(본인 행 CRUD, 공유를 켠 행은 로그인 사용자 SELECT)
2. `supabase/content_schema.sql` — `es_content_items` · `es_allowed_users` 표와 RLS(공개 행은 누구나, 비공개 행은 등록 계정만)
3. `supabase/seed_content_1.sql` → `seed_content_2.sql` → `seed_content_3.sql` → `seed_content_4.sql` — 공개 학습 콘텐츠
4. `supabase/seed_v330_expand.sql` — 단어·문장 패턴·실전 질문 확장분
5. `supabase/seed_v350_tutorials.sql` — 동화·영화·애니메이션 등 튜토리얼 보강 세트
6. `supabase/shared_songs.sql` — 등록 계정끼리 내 노래·다이얼로그 공유 (실행 전에는 공유만 꺼지고 앱은 그대로 동작)
7. 노래(비공개) 콘텐츠는 저작권 때문에 저장소에 올리지 않습니다. `content/private/` 원본에서 `node scripts/build-seed-sql.mjs`로 seed SQL을 만들어 실행합니다.

그 밖에 [Authentication → URL Configuration](https://supabase.com/dashboard/project/kerajdixknoosmqlbmgi/auth/url-configuration)의 Redirect URLs에 `https://shcheon.github.io/english-speaking/`(로컬은 `http://localhost:5175/english-speaking/`)를 등록하고, Google 제공자가 켜져 있어야 합니다. 접속 정보는 `src/lib/supabase.ts`의 기본값을 쓰고, `.env`에 `VITE_SUPABASE_URL` · `VITE_SUPABASE_ANON_KEY`가 있으면 그 값을 먼저 씁니다.

## 파일 구조

```
english-speaking/
├── index.html               # Vite 진입점 + 아이콘·매니페스트 링크
├── vite.config.ts           # base: '/english-speaking/', 개발 포트 5175
├── public/                  # 아이콘·manifest.webmanifest·sw.js(오프라인)·changelog.json
├── content/                 # 학습 콘텐츠 seed 원본 (앱 번들에 들어가지 않음)
├── supabase/                # 표·권한·seed SQL
├── scripts/                 # seed SQL 생성, 아이콘 생성, 데이터 검증
└── src/
    ├── main.tsx             # React 마운트 + 서비스 워커 등록
    ├── App.tsx              # 화면 상태·전환
    ├── index.css            # styles/ 8개 파일을 원래 순서대로 불러옴
    ├── styles/              # 글꼴·테마·레이아웃·실전·학습·다이얼로그·내 콘텐츠·홈/퀴즈
    ├── data/
    │   ├── tutorial.ts      # 튜토리얼 유형·카테고리 정의
    │   ├── lessons.ts       # DB에서 받은 레슨 보관함
    │   ├── words.ts · patterns.ts · situations.ts · opic*.ts  # 콘텐츠 그릇(실내용은 DB)
    │   ├── exam-*.ts        # 실전 질문 은행
    │   ├── info.ts          # 앱 소개·학습 방법·기록과 개인정보
    │   └── changelog.ts     # 변경이력 (CHANGELOG.md·public/changelog.json과 동기화)
    ├── lib/
    │   ├── storage.ts       # localStorage 키 일체 + 계정과 주고받는 progress/stats
    │   ├── cloud.ts         # 구글 로그인·계정별 진도·다른 사람 기록
    │   ├── contentStore.ts  # DB 콘텐츠 받기·캐시·노래 잠금 상태
    │   ├── opicSurvey.ts · opicSurveyQuestions.ts  # OPIc 배경 설문 저장·문항 데이터
    │   ├── opicExamSet.ts · opicPracticeQuiz.ts    # OPIc 시험 세트 출제·연습 20문항 생성
    │   ├── aiReview.ts      # AI 연결(Codex·Claude·Gemini) 호출
    │   ├── aiScript.ts      # AI 자동생성 프롬프트·생성·중복 방지
    │   ├── quiz.ts · useQuiz.ts · practice.ts      # 퀴즈·연습 문제 생성과 풀이 상태
    │   ├── dashboard.ts     # 대시보드·기록 수치 계산
    │   └── grammar.ts · exam.ts · tts.ts · theme.ts 등
    └── components/
        ├── SidePanel.tsx · Header.tsx        # 사이드 메뉴·상단 머리
        ├── DashboardTab.tsx                  # 대시보드
        ├── TutorialTab.tsx · PracticeStage.tsx · tutorialCopy.ts  # 튜토리얼 학습·연습
        ├── StudyTab.tsx · WordsTab.tsx · PatternsTab.tsx · QuizCard.tsx  # 표현학습
        ├── ExamTab.tsx · ExamLogTab.tsx      # 실전 모드·실전 기록
        ├── ReviewTab.tsx                     # 표현 복습
        ├── StatsTab.tsx · OthersTab.tsx      # 기록·다른 사람 기록
        ├── SettingsTab.tsx · AccountBox.tsx  # 설정·계정
        ├── OpicSurveyDialog.tsx              # OPIc 배경 설문 팝업
        ├── AiGenerateDialog.tsx · AiReviewBox.tsx  # AI 자동생성·AI 검토
        └── 그 밖 팝업·공용 컴포넌트
```

## 버전·변경이력 규칙

버전을 올릴 때는 아래를 한 번에 맞춥니다.

- `src/lib/version.ts`의 `APP_VERSION`
- `package.json`의 `version`
- 변경이력 3곳: `CHANGELOG.md` · `src/data/changelog.ts` · `public/changelog.json`
