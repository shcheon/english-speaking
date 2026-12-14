# 영어스피킹

OPIc IH를 목표로 **기습 질문 → 영어로 답하기 → 즉시 검토 → 모범 답변 훈련**을 한 화면에서 반복하는 영어 회화 학습 웹 앱입니다.
**React + TypeScript + Vite** 로 만들어졌고, GitHub Actions 가 빌드해 GitHub Pages 에 올립니다.

- 6개 상황 × 50문장 = **300문장**
- 문제 생성기 **6,041가지 조합**
- 답변을 쓰면 바로 뜨는 **즉시 문법 검사 + 문장 검토**
- 듣기(TTS) · 단어 블록 퍼즐 · 별표/복습장 · 학습 기록

---

## 기술 스택

| 항목 | 버전·설정 |
| --- | --- |
| 프레임워크 | React 18 |
| 언어 | TypeScript 5.6 (`strict`, `noUnusedLocals`, `noUnusedParameters`) |
| 빌드 | Vite 5 (`base: '/english-speaking/'`) |
| 배포 | GitHub Actions → GitHub Pages |
| 상태 저장 | `localStorage` / `sessionStorage` (서버·로그인 없음) |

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

### 2. 새 문제 생성기 — 6,041가지 조합

카테고리마다 준비된 **문장 템플릿 × 슬롯 단어 풀 × 마무리 문장(tail)** 을 조합해, 원본 300문장에 없는 새 질문을 즉석에서 만듭니다.

| 상황 | 조합 수 |
| --- | --: |
| ✈️ 공항·교통 | 1,302 |
| 🏨 호텔·숙소 | 532 |
| 🍽️ 식당·카페 | 504 |
| 🚨 돌발·클레임 | 714 |
| 💬 일상·스몰토크 | 2,422 |
| 🎯 OPIc 기습질문 | 567 |
| **합계** | **6,041** |

- 유형 필터(`전체`/`실전 요청`/`과거 경험`/`미래·계획`/`느낌·감정`)로 골라 생성할 수 있습니다.
- 최근에 나온 문제는 다시 나오지 않도록 최근 기록(40개)을 피해 뽑습니다.
- 한국어 조사(은/는, 을/를 …)는 받침 유무에 맞춰 자동으로 붙여, 슬롯을 채워도 어색하지 않습니다.
- 생성한 문제는 **저장**해 두면 복습장에 쌓이고, 그 문제만 따로 "마스터" 처리할 수 있습니다(원본 300문장 마스터 숫자에는 포함되지 않음).

### 3. 즉시 문법·문장 검토기

답변을 쓰고 **🔍 즉시 문법·문장 검토**를 누르면, 그 자리에서 오류를 짚고 고친 문장을 제안합니다.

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

고친 문장은 **"이 문장으로 바꾸기"** 한 번으로 입력창에 반영됩니다.
더 깊은 첨삭이 필요할 때는 **✨ 피클 정밀 첨삭** 버튼으로 Pickle 앱에 교정을 요청할 수 있습니다.

### 4. 학습 흐름

화면 위쪽 세 탭으로 나뉩니다.

- **기습 질문** — 상황 선택 → 질문 듣기(🔊, 🐢 0.8x) → `✍️ 내 답변 & 교정`에서 답 쓰고 검토, 또는 `💡 모범 답변 훈련`에서 3단계로 연습
  1. **듣기** — 자막을 가린 채 듣고 따라 말하기
  2. **맞추기 🎮** — 문장이 단어 블록으로 흩어져 나오고, 순서대로 눌러 문장을 복원 (연속 정답 콤보 ⚡)
  3. **표현 팁** — 핵심 표현과 요령 확인
  - 질문 문장은 🙈 가리기로 한글/영문을 가리고 들을 수 있고, `‹ 이전`·`다음 ›`와 **번호 점프 그리드(1~50)** 로 원하는 문장으로 바로 이동합니다.
- **표현·복습장** — 전체 / 별표 ★ / 복습 필요 / 마스터 ✓ 로 걸러 보고, 상황별로도 볼 수 있습니다. 🔊로 듣고 `연습하기`로 그 문장으로 이동합니다.
- **내 기록** — 레벨(워밍업 🌱 → 말문 트임 💬 → 여행 프리패스 ✈️ → OPIc IH 근접 🔥 → IH 마스터 👑), 마스터 문장·표현 수, 최고 콤보, 상황별 진행률, 학습 기록 초기화.

### 5. 듣기 (TTS)

- Pickle 앱의 미니앱으로 열 때는 미니앱 백엔드(`api/tts`)가 실제 영어 MP3를 만들어 `<audio>`로 재생합니다. 아이폰(WKWebView)에서는 `speechSynthesis`가 무음인 경우가 많아 이 경로를 먼저 씁니다.
- 백엔드가 없는 정적 웹(GitHub Pages)에서는 브라우저의 Web Speech API(`speechSynthesis`)로 자동 폴백합니다.
- 어느 쪽이든 영어 음성을 우선 선택하고, 1.0x / 0.8x 속도를 지원합니다.

---

## 저장 구조

서버나 로그인 없이 **브라우저 `localStorage`** 에만 저장합니다. 기기를 바꾸면 기록은 따라가지 않습니다.

| 키 | 내용 |
| --- | --- |
| `eng_done_<문장ID>` | 마스터 완료 표시 (`1`) |
| `eng_star_<문장ID>` | 별표 표시 (`1`) |
| `eng_ans_<문장ID>` | 내가 쓴 답변 |
| `eng_feedback_<문장ID>` | 피클 교정 노트 |
| `eng_draft_id` / `eng_draft_q` / `eng_draft_a` | 마지막으로 쓰던 답변 초안 |
| `eng_gen_saved` | 저장한 생성 문제 (최대 60개, JSON) |
| `eng_gen_recent` | 최근 생성 문제 서명 (최대 40개, JSON — 중복 방지용) |
| `eng_streak` / `eng_last_date` | 연속 학습 일수와 마지막 학습 날짜 |
| `eng_best_combo` | 단어 퍼즐 최고 콤보 |

마지막으로 보던 탭·상황은 `sessionStorage`의 `eng_tab`·`eng_cat`에 남습니다.
`내 기록 → 학습 기록 초기화`는 위 `eng_*` 학습 기록을 지웁니다.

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

GitHub App 권한(`workflows`) 때문에 `.github/workflows/deploy.yml` 은 자동으로 올릴 수 없어, 저장소에 워크플로 파일이 아직 없습니다. 활성화하려면:

1. `ci/github-pages-deploy.yml` 내용을 복사해 GitHub 웹에서 `.github/workflows/deploy.yml` 로 새 파일을 만듭니다.
   (https://github.com/shcheon/english-speaking/new/main?filename=.github/workflows/deploy.yml)
2. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.

그 뒤로는 `main` 에 푸시할 때마다 자동으로 배포됩니다.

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
├── index.html                  # Vite 진입점 (React 마운트)
├── vite.config.ts              # base: '/english-speaking/'
├── tsconfig.json               # strict TypeScript 설정
├── ci/github-pages-deploy.yml  # Pages 배포 워크플로 (`.github/workflows/deploy.yml` 로 복사해 활성화)
└── src/
    ├── main.tsx                # ReactDOM 마운트
    ├── App.tsx                 # 화면 상태·이벤트 (탭, 문제 이동, 퍼즐, 복습장, 기록)
    ├── index.css               # 디자인 토큰(라이트/다크) + 컴포넌트 스타일
    ├── data/
    │   ├── situations.ts       # 300문장 (6개 상황 × 50)
    │   └── templates.ts        # 생성기 템플릿·슬롯 풀·tail
    ├── lib/
    │   ├── types.ts            # 문장·생성기·검토 결과 타입
    │   ├── generator.ts        # ALL_ITEMS, generateItem, 조합 수 계산
    │   ├── grammar.ts          # checkGrammar, reviewAnswer
    │   ├── text.ts             # 조사(josa)·템플릿 채우기·해시
    │   ├── storage.ts          # localStorage/sessionStorage 키 일체
    │   └── tts.ts              # api/tts MP3 → speechSynthesis 폴백
    └── components/
        ├── Header.tsx          # 제목·연속일수 배지
        ├── LessonTab.tsx       # 기습 질문 탭
        ├── AnswerPane.tsx      # 내 답변 + 즉시 검토 결과
        ├── ModelPane.tsx       # 모범 답변 3단계 훈련
        ├── Puzzle.tsx          # 단어 블록 퍼즐
        ├── JumpPanel.tsx       # 1~50 번호 점프 그리드
        ├── ReviewTab.tsx       # 표현·복습장
        ├── StatsTab.tsx        # 내 기록
        └── Toast.tsx           # 하단 알림
```

- 데이터(`src/data`)와 순수 로직(`src/lib`)은 화면과 분리되어 있어 그대로 테스트할 수 있습니다.
- 화면 상태는 `App.tsx` 한 곳에서 관리하고, 각 탭은 표시만 담당합니다.

### 문장 추가·수정

`src/data/situations.ts` 의 해당 상황 `items`에 같은 형식의 객체를 하나 더 넣으면 됩니다. 새 문제 생성 조합을 늘리려면 `src/data/templates.ts` 의 `GEN.cats.<상황>.templates` 에 템플릿을 추가하거나 `pools` 의 단어를 늘리면 되고, 조합 수는 앱 안에서 자동으로 다시 계산됩니다.
