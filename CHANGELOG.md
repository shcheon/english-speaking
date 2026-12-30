# 변경이력

마이스픽의 버전별 기록입니다. 앱 안에서는 사이드 메뉴(☰) → 변경이력에서 같은 내용을 봅니다.
(같은 내용이 `src/data/changelog.ts` · `public/changelog.json` 에도 있습니다.)

## v3.6.46 — 2026-12-30

**🖥️ PC 해설 팝업 너비 제한**

- [UI] styles/05-learning.css — PC(600px 이상)에서 튜토리얼 연습 해설 팝업 너비를 340px로 제한해 가로로 길게 늘어나 보이지 않게 했다. 모바일 너비는 그대로다
- [Infra] 버전 v3.6.46 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.45 — 2026-12-29

**🔤 폰트 굵기 낮춤**

- [Style] styles/*.css — 프리텐다드가 너무 볼드하게 보여 앱 전체 글자 굵기를 한 단계씩 낮췄다(800→700·700→600·600→500·900→800). 본문은 400, 굵은 글자(b·strong)는 600, 제목은 700으로 맞췄다
- [Infra] 버전 v3.6.45 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.44 — 2026-12-29

**🔊 남녀 목소리 안 갈리던 문제 수정**

- [Fix] lib/tts.ts — 남자 목소리가 영국식(Daniel 등)이면 utterance 언어를 en-US로 고정해 아이폰이 고른 목소리를 무시하고 기본 목소리로 읽던 문제를 고쳤다. 이제 고른 목소리의 언어를 그대로 맞춘다
- [Fix] lib/tts.ts — 남자 음성이 기기에 없으면 여자 목소리와 같은 음성으로 폴백하던 것을 바꿔, 성별을 모르는 다른 영어 음성이라도 골라 두 화자가 서로 다른 목소리가 되게 했다. 장난감 목소리(Fred 등)는 맨 뒤로 미룬다. 그래도 같은 목소리뿐이면 음높이(여자 1.25·남자 0.55)와 속도를 크게 벌려 구분하고, 성별이 맞는 목소리를 골랐을 때도 음높이·속도를 조금 벌린다
- [UI] components/SettingsTab.tsx — 설정 → 영어 음성에 지금 기기에서 실제로 고른 여자·남자 목소리 이름과 여자/남자 목소리 들어보기 버튼을 추가했다
- [Infra] 버전 v3.6.44 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.43 — 2026-12-29

**🔊 다이얼로그 남녀 목소리 · 폰트 변경**

- [Feat] lib/tts.ts · components/TutorialTab.tsx · App.tsx — 다이얼로그 음성을 화자별로 나눠 읽는다. 화자 A는 여자, B는 남자 목소리로, 기기 영어 음성 목록에서 이름으로 성별을 가려 고품질 음성을 먼저 고른다. 원하는 성별 음성이 없으면 가장 좋은 음성으로 폴백하되 음높이를 바꿔 두 화자를 구분한다. 전체 듣기와 말풍선 🔊 모두 적용
- [UI] components/SettingsTab.tsx — 영어 음성 안내에 남자 목소리(Evan·Nathan) 내려받기를 추가했다
- [Style] index.html · styles/01-fonts-base.css · 02-theme-shell.css · public/sw.js — 글꼴을 나눔스퀘어라운드에서 프리텐다드(Pretendard Variable)로 바꿨다. CDN 다이내믹 서브셋을 불러오고 서비스 워커가 캐시해 오프라인에서도 같은 글꼴로 뜬다
- [Infra] 버전 v3.6.43 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.42 — 2026-12-29

**☀️ 화이트 모드 UI 다듬기**

- [Style] styles/02-theme-shell.css — 화이트 모드 보조 글자·테두리·상태 색(파랑·초록·빨강·주황) 대비를 높이고, 파스텔 바탕과 카드 윤곽·그림자를 또렷하게 했다. 진행 바 바탕과 포커스 표시도 잘 보이게 맞췄다
- [Style] styles/06-dialogue.css · 07-custom-content.css · 08-home-quiz.css — 연한 안내 바·배지·버튼 색을 화이트 모드 기준으로 진하게 맞추고, 비활성 버튼이 흰 바탕에 묻히지 않게 했다. 다크 모드는 그대로다
- [Infra] 버전 v3.6.42 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.41 — 2026-12-29

**🏷️ 앱 이름 변경 — 마이스픽**

- [UI] Header · SidePanel · data/info.ts · index.html · manifest.webmanifest — 앱 이름을 영어스피킹에서 마이스픽으로 바꿨다. 화면 머리·사이드 메뉴·앱 소개·브라우저 제목·홈 화면 이름에 모두 마이스픽으로 보인다
- [Docs] README.md — 앱 이름을 마이스픽으로 맞췄다. 저장소·배포 주소(english-speaking)는 그대로다
- [Infra] 버전 v3.6.41 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.40 — 2026-12-29

**🧹 리팩토링 — 큰 파일 분리**

- [Refactor] index.css · styles/ — 5,367줄이던 스타일을 글꼴·테마·레이아웃·실전·학습·다이얼로그·내 콘텐츠·홈/퀴즈 8개 파일로 나누고, index.css는 원래 순서대로 불러오기만 한다. 합친 내용은 기존과 동일하다
- [Refactor] lib/opicSurvey.ts · lib/opicSurveyQuestions.ts — 설문 문항·선택지 데이터를 별도 파일로 분리하고, opicSurvey.ts는 저장·요약·점수 계산만 남겼다. 기존 import 경로는 그대로 쓸 수 있게 다시 내보낸다
- [Refactor] lib/opicExamSet.ts · lib/opicPracticeQuiz.ts · components/TutorialTab.tsx · components/tutorialCopy.ts — OPIc 연습 20문항 생성을 별도 파일로, 튜토리얼 화면 문구·색종이 상수를 tutorialCopy로 분리했다. 동작은 바꾸지 않았다
- [Infra] 버전 v3.6.40 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.39 — 2026-12-29

**✨ OPIc AI 프롬프트 재구성**

- [Feat] lib/aiScript.ts — OPIc AI 자동생성 프롬프트를 배경 설문·난이도 기반 시험 세트로 재구성했다. 실제 시험 순서(자기소개→설문 콤보 2개→돌발 콤보→롤플레이→비교·변화→사회 이슈)로 Ava 질문과 내 답변을 번갈아 만들고, 난이도 1~2는 12문항·3~6은 15문항에 답변 길이·수준도 난이도에 맞춘다. 문항이 모자란 결과는 버리고 다시 생성한다
- [UI] components/AiGenerateDialog.tsx · data/info.ts — OPIc AI 자동생성은 한 번에 1세트만 만들고 개수 선택을 보여 주지 않는다. 무료 모델 분량을 고려해 연습문제는 5개만 만들며, 설문이 없으면 일반 주제로 생성한다는 안내를 보여 준다
- [Infra] 버전 v3.6.39 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.38 — 2026-12-29

**🎯 OPIc 난이도별 질문·답변**

- [Feat] lib/opicExamSet.ts — OPIc 난이도 1~6에 따라 문항 수만이 아니라 질문 깊이와 예시 답변 길이·수준을 바꾼다. 1~2는 짧고 쉬운 질문에 2~3문장 답변, 3은 간단한 문장 4~5개, 4는 IM2~IH 전체 답변, 5~6은 이유·대조·의견을 묻는 후속 질문과 확장 답변
- [UI] components/TutorialTab.tsx · components/ExamTab.tsx · data/info.ts — 난이도에 따라 질문·답변 수준이 달라진다는 안내로 맞췄다
- [Infra] 버전 v3.6.38 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.37 — 2026-12-29

**✨ OPIc AI 자동생성 세트 수 지정**

- [UI] components/AiGenerateDialog.tsx — OPIc에서 AI 자동생성을 열면 카테고리 선택 없이 만들 세트 수(1~5세트)만 지정한다. 진행 표시도 세트 단위로 보여 준다
- [UI] components/TutorialTab.tsx — OPIc + 메뉴에서는 새 카테고리·다이얼로그 추가 항목을 빼고 AI 자동생성만 보여 준다
- [Infra] 버전 v3.6.37 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.36 — 2026-12-29

**🎯 OPIc 설문 버튼 오른쪽 상단·내용 정렬**

- [UI] components/TutorialTab.tsx · components/ExamTab.tsx — OPIc 카테고리 화면에서 설문 다시 하기 버튼을 설문 카드 오른쪽 상단에 배치하고, 설문 내용을 난이도·직업·학생·수강·거주·여가·취미·관심사·운동·휴가·출장 항목별 줄로 정렬해 보여 준다
- [Feat] lib/opicSurvey.ts — surveyGroups로 설문 답을 항목별로 묶어 돌려준다
- [Infra] 버전 v3.6.36 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.35 — 2026-12-29

**✨ OPIc 추가 버튼·AI 자동생성 노출**

- [UI] components/TutorialTab.tsx — 튜토리얼 학습 OPIc 시험 세트 화면에도 오른쪽 아래 + 추가 버튼을 보여 준다. + 메뉴에서 새 카테고리·이 카테고리에 다이얼로그·AI 자동생성을 다른 유형과 똑같이 쓸 수 있다
- [Infra] 버전 v3.6.35 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.34 — 2026-12-29

**🎯 OPIc 연습 다이얼로그 기반 20문항**

- [Feat] lib/opicExamSet.ts — OPIc 튜토리얼 연습의 고정 5문항을 없애고, 이번 시험 세트 다이얼로그에서 핵심 표현 빈칸·뜻, 답변 구조, 질문 뜻, 문제 유형·순서를 뽑아 20문항을 만든다. 설문 주제·롤플레이가 바뀌면 문제도 함께 바뀐다
- [Feat] lib/practice.ts · data/tutorial.ts — 세트별 연습 문항 수(practiceCount)를 지정할 수 있게 했다. 기본은 5문항 그대로, OPIc 시험 세트만 20문항
- [Docs] data/info.ts — 앱 소개·학습 방법 문구에 OPIc 연습 20문항을 반영했다
- [Infra] 버전 v3.6.34 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.33 — 2026-12-29

**🧹 실전 안내 문구 제거**

- [UI] components/ExamTab.tsx — 실전 답변 화면의 기록 위치 안내 문구를 없앴다
- [Infra] 버전 v3.6.33 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.32 — 2026-12-29

**🎯 OPIc 시험 세트 시작 버튼 제거**

- [UI] components/TutorialTab.tsx · ExamTab.tsx — OPIc 시험 세트 화면의 ‘배경 설문으로 시험 세트 시작하기’ 버튼을 없앴다. 튜토리얼 학습·실전 모드 모두 아래 ‘다음 단계 →’를 누르면 배경 설문을 기준으로 시험 세트를 다시 출제해 시작한다
- [Style] index.css — 시작 버튼이 있던 자리 스타일(.opic-set-acts)을 걷어내고 출제 순서 아래 여백을 맞췄다
- [Infra] 버전 v3.6.32 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.31 — 2026-12-29

**🧹 설정 학습 기록 초기화·학습 콘텐츠 제거**

- [UI] components/SettingsTab.tsx — 설정의 학습 기록(맞힌 단어·맞힌 패턴 초기화) 줄과 팝업을 없앴다. 초기화는 기록 맨 아래 학습 기록 초기화에서만 한다
- [UI] components/WordsTab.tsx · PatternsTab.tsx — 모두 맞힌 뒤 안내의 초기화 위치를 기록 맨 아래 학습 기록 초기화로 맞췄다
- [UI] components/SettingsTab.tsx · App.tsx — 설정의 학습 콘텐츠 줄과 팝업(개수·콘텐츠 다시 불러오기)을 없앴다. 콘텐츠 불러오기 자체와 실패 안내의 다시 불러오기는 그대로다
- [Docs] data/info.ts — 앱 소개 문구에서 설정 학습 기록·학습 콘텐츠 줄을 뺐다
- [Infra] 버전 v3.6.31 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.30 — 2026-12-29

**🎓 튜토리얼 연습 한 문제씩·해설 팝업**

- [UI] components/TutorialTab.tsx · index.css — 튜토리얼 연습을 문제 목록에서 한 문제씩 보여 주는 화면으로 바꿨다. 지금 문제 번호(1 / 5)도 보인다
- [UI] components/TutorialTab.tsx — 답을 고르면 해설이 팝업으로 뜨고, 팝업을 닫거나(배경·×·Esc) 다음 문제 버튼을 누르면 다음 문제가 나온다. 마지막 팝업을 닫으면 마무리·학습 완료로 넘어간다
- [Docs] data/info.ts — 앱 소개·학습 방법 문구에 연습 한 문제씩·해설 팝업을 맞췄다
- [Infra] 버전 v3.6.30 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.29 — 2026-12-29

**📖 표현학습 해설 팝업**

- [UI] components/QuizCard.tsx · WordsTab.tsx · PatternsTab.tsx · index.css — 표현학습에서 답을 고르면 하단에 나오던 해설(정답 여부·예문·해석·노트)을 팝업으로 보여 준다
- [UI] components/QuizCard.tsx — 해설 팝업을 닫거나(배경·×·Esc) 다음 문제 버튼을 누르면 다음 문제가 나온다. 표현 복습 해설은 하단 그대로다
- [Docs] data/info.ts — 앱 소개 문구에 표현학습 해설 팝업을 맞췄다
- [Infra] 버전 v3.6.29 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.28 — 2026-12-29

**🏠 대시보드 메뉴별 진도 리스트**

- [UI] components/DashboardTab.tsx · index.css — 대시보드 아래 ‘함께 배우는 사람’ 카드를 없앴다
- [UI] components/DashboardTab.tsx · lib/dashboard.ts · index.css — 빠른 시작 카드를 메뉴별 진도 리스트로 바꿨다. 튜토리얼 학습·표현학습은 푼 개수·%·프로그레스바, 실전 모드는 제출한 답변 개수를 보여 주고 누르면 그 메뉴로 들어간다
- [Docs] data/info.ts — 앱 소개·학습 방법 문구를 메뉴별 진도 리스트로 맞췄다
- [Infra] 버전 v3.6.28 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.27 — 2026-12-29

**📖 표현학습 이름·진행 카드 제거**

- [UI] components/SidePanel.tsx · Header.tsx · DashboardTab.tsx · StudyTab.tsx — ‘단어 및 문장 학습’ 메뉴 이름을 ‘표현학습’으로 바꿨다
- [UI] components/WordsTab.tsx · PatternsTab.tsx — 맞힌 단어 문제·맞힌 문장 패턴 문제 카드를 없앴다. 필터 아래 퀴즈가 바로 나온다
- [Docs] data/info.ts — 앱 소개·학습 방법 문구를 표현학습 이름으로 맞췄다
- [Infra] 버전 v3.6.27 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.26 — 2026-12-29

**📊 기록 실전 답변 개수·질문과 답변**

- [UI] components/StatsTab.tsx · index.css — 기록 상단 카드에 실전 답변 개수를 맞힌 단어·문장 패턴 옆 세 번째 카드로 보여 주고, 누르면 검색창 있는 팝업으로 최신순 질문(영어·한국어 해석)과 내 답변을 보여 준다
- [Docs] data/info.ts — 앱 소개·학습 방법의 지난 답변 위치를 기록 상단 실전 답변 카드로 맞췄다
- [Infra] 버전 v3.6.26 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.25 — 2026-12-29

**🎤 실전 생활영어 카테고리 리스트**

- [UI] components/ExamTab.tsx · index.css — 실전 모드 생활영어 카테고리 항목을 2열 카드에서 튜토리얼 학습과 같은 1열 리스트(왼쪽 아이콘 · 이름 · 오른쪽 ›)로 바꿨다
- [Infra] 버전 v3.6.25 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.24 — 2026-12-29

**🧹 표현 복습 상단 탭·별표 문장 제거**

- [UI] components/ReviewTab.tsx — 표현 복습 상단의 표현 복습·별표 문장 탭을 없애고, 별표 문장 목록 화면도 걷어냈다. 이제 들어오면 맞힌 단어·문장 패턴 복습 문제가 바로 나온다 (별표 데이터 자체는 지우지 않음)
- [Refactor] App.tsx · index.css — 별표 문장에서 실전으로 넘어가던 practice와 안 쓰게 된 review-item·review-tools 스타일을 정리했다
- [Docs] data/info.ts — 앱 소개·학습 방법에서 별표 문장 다시 연습 안내를 뺐다
- [Infra] 버전 v3.6.24 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.23 — 2026-12-29

**📖 단어 및 문장 학습으로 메뉴 합치기**

- [UI] components/StudyTab.tsx · SidePanel.tsx · Header.tsx — 단어와 문장 패턴 메뉴를 ‘단어 및 문장 학습’ 하나로 합쳤다. 화면 위 탭으로 단어 / 문장 패턴을 오가며, 각 퀴즈의 필터·진행율은 그대로다
- [UI] components/DashboardTab.tsx — 빠른 시작의 단어 퀴즈·문장 패턴 카드를 ‘단어 및 문장 학습’ 하나로 합치고, 진행 숫자는 단어+문장 패턴 합계로 보여 준다
- [UI] App.tsx · lib/types.ts — 화면 값을 study 하나로 맞췄다. 합치기 전 단어·문장 패턴 화면을 보고 있던 세션도 새 화면으로 이어지고, 복습 화면의 ‘풀러 가기’는 해당 탭으로 바로 연다
- [Docs] data/info.ts — 앱 소개·학습 방법 문구를 합친 메뉴 이름으로 맞췄다
- [Infra] 버전 v3.6.23 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.22 — 2026-12-28

**🎤 실전 유형 리스트 · 생활영어·OPIC 두 개**

- [UI] components/ExamTab.tsx · index.css — 실전 모드 유형 탭을 튜토리얼 학습 메뉴와 같은 1열 리스트(왼쪽 아이콘 · 이름 · 오른쪽 ›)로 바꿨다
- [UI] data/tutorial.ts · App.tsx — 실전 유형은 생활영어 · OPIC 시험 두 개만 남겼다. 관광여행 · 느낌·경험 말하기는 생활영어 하나로 합쳐 카테고리(관광 10상황 + 느낌·경험 3흐름, 내 카테고리 포함)와 질문 은행을 함께 보여 준다
- [Infra] 버전 v3.6.22 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.21 — 2026-12-28

**📊 기록 최고 콤보·현재 레벨 카드 제거**

- [UI] components/StatsTab.tsx — 기록 요약 상단 수치에서 최고 콤보 카드를 없앴다. 맞힌 단어·맞힌 문장 패턴 두 카드만 남고, 초기화 팝업 항목 이름도 연속 학습일로 맞췄다
- [UI] components/StatsTab.tsx — 기록 요약 맨 위 현재 레벨 카드도 없앴다
- [Style] index.css — 수치 카드 격자를 3칸에서 2칸으로 바꿨다
- [Infra] 버전 v3.6.21 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.20 — 2026-12-28

**🧹 학습 기록 초기화 항목 선택 · 튜토리얼 답변 탭 제거**

- [UI] components/StatsTab.tsx — 기록 요약 맨 아래 학습 기록 초기화 버튼을 누르면 팝업이 뜨고, 튜토리얼 학습 진행율·맞힌 단어·맞힌 문장 패턴·실전 기록·튜토리얼 실전 답변·문장 마스터·별표·답변·연속 학습일·최고 콤보를 체크박스로 골라 고른 항목만 초기화한다 (전체 선택 포함, 하나도 안 고르면 초기화 버튼 비활성)
- [Feat] lib/storage.ts — resetProgressItems로 고른 항목의 저장 키만 지운다. 기존 resetProgress는 전체 항목 초기화로 그대로 둔다
- [UI] components/StatsTab.tsx · App.tsx — 기록 화면의 튜토리얼 답변 탭을 없앴다 (요약·실전 기록·다른 사람 기록만 남음, 쌓인 답변 데이터는 지우지 않음)
- [UI] components/StatsTab.tsx — 기록 메뉴 상단의 요약·실전 기록 탭바를 없앴다. 기록은 요약 화면으로 바로 열리고, 다른 사람 기록은 대시보드에서 들어간다
- [Infra] 버전 v3.6.20 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.19 — 2026-12-28

**📊 기록 학습 진행율 카드 합치기**

- [UI] components/StatsTab.tsx — 기록 요약의 '튜토리얼 학습 진행율'과 '카테고리별 다이얼로그' 카드를 '학습 진행율' 카드 하나로 합쳤다. 전체 진행 막대 아래 유형마다 푼/전체·%와 프로그레스바가 보이고, 유형을 펼치면 카테고리별 다이얼로그 진행율이 개별로 프로그레스바로 보인다
- [UI] components/StatsTab.tsx — 생활영어 포함 모든 유형이 접힌 상태로 시작한다 (계속 열려 있던 첫 유형 기본 펼침 제거)
- [UI] components/StatsTab.tsx — '유형별 실전 기록' 카드를 없앴다
- [Feat] lib/dashboard.ts — categoryDialogueCounts가 카테고리·유형·전체 푼 다이얼로그 수도 함께 센다 (카테고리 화면 수치와 같은 기준)
- [Infra] 버전 v3.6.19 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.18 — 2026-12-28

**⚙️ 내 기록 공유 설정으로 이동**

- [UI] components/StatsTab.tsx · App.tsx — 기록 요약 맨 위 '내 기록 공유' 카드를 없애고, 설정의 '내 기록 공유' 줄에서만 켜고 끄게 했다
- [Docs] components/OthersTab.tsx · data/info.ts — 공유 켜고 끄는 위치 안내를 기록 → 요약에서 설정으로 맞췄다
- [Infra] 버전 v3.6.18 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.17 — 2026-12-28

**📊 기록 화면 개편 · 맞힌 단어·패턴 팝업**

- [UI] components/StatsTab.tsx — 기록 요약에서 '지금 앱의 콘텐츠' 카드를 없앴다
- [UI] components/StatsTab.tsx — 카테고리별 다이얼로그를 유형별로 접었다 펼 수 있게 했다 (첫 유형만 기본으로 펼침, 접힌 상태에서도 유형 합계는 보임)
- [UI] components/StatsTab.tsx — 유형별 실전 기록 아래 있던 맞힌 단어·맞힌 문장 패턴 펼침 카드를 없애고, 상단 맞힌 단어·맞힌 문장 패턴 카드를 누르면 검색창이 있는 팝업으로 전체 목록(단어·뜻·날짜)을 보여 준다. 검색은 단어·뜻 모두에서 찾고, 배경 탭·Esc·×로 닫힌다
- [Feat] lib/storage.ts · lib/opicSurvey.ts · lib/cloud.ts — OPIc 배경 설문 답을 기기에 저장(로그인하면 사용자별 칸, 예전 단일 키 답 이어받음)하고, 로그인·온라인이면 계정 기록(es_user_progress.progress.eng_opic_survey)에도 함께 저장한다. 서버에 설문이 있으면 그 설문을 기기에 맞추고, 없으면 기기 설문을 계정으로 올리며, 오프라인에서 바꾼 설문은 연결이 돌아올 때 올린다
- [Infra] 버전 v3.6.17 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.16 — 2026-12-28

**🧹 OPIc 카테고리 선택 제거 · 설문 기반 재출제**

- [UI] components/TutorialTab.tsx — OPIc 시험 화면에서 카테고리 선택 항목(내 다이얼로그·공유된 다이얼로그 목록, 오른쪽 아래 + 추가 메뉴)을 없애고 배경 설문과 시험 세트 시작만 남겼다 (기존 내 다이얼로그 데이터는 지우지 않음)
- [UI] components/TutorialTab.tsx · components/ExamTab.tsx — OPIc에서는 단계 표시의 2단계를 '카테고리' 대신 '시험 세트'로 보여 준다 (튜토리얼·실전 공통)
- [Feat] lib/opicExamSet.ts · components/TutorialTab.tsx · components/ExamTab.tsx · App.tsx — 다이얼로그·실전 문제 출제를 배경 설문 기반 재출제로 바꿨다: 시작할 때마다 최신 배경 설문을 다시 읽어 새 시험 세트를 출제하고, 저장해 둔 지난 세트나 다른 메뉴에서 설문을 바꾸기 전 세트를 이어 쓰지 않는다. 설문 서명은 키·선택 순서를 정렬해 비교한다
- [Infra] 버전 v3.6.16 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.15 — 2026-12-28

**🎯 OPIc 시험 세트 개편 · 실전 시간 카운팅**

- [Feat] lib/opicExamSet.ts · components/TutorialTab.tsx — OPIc 튜토리얼에서 질문 유형·상황 선택을 없애고, 배경 설문에 맞춰 실제 시험 순서대로 순차 출제한다(난이도 1~2는 12문항, 3~6은 15문항: 자기소개 → 설문 주제 콤보 2묶음 → 돌발 콤보 → 롤플레이 3문항 → 비교·변화 → 사회 이슈). 주제는 설문 항목 중 무작위, 다이얼로그는 질문(Ava)과 IM2~IH 수준 예시 답변을 번갈아 보여 주고 🔄로 새 세트를 다시 뽑는다
- [Feat] components/ExamTab.tsx · App.tsx — 실전 메뉴 OPIc도 같은 시험 세트로 순차 출제하고, 전체 경과·문항별 시간·남은 시간(40분 기준)을 1초 단위로 카운팅해 보여 준다. 제출 답변의 모범답변은 IM2~IH 예시 답변으로 AI 검토에 쓰인다
- [Infra] 버전 v3.6.15 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.14 — 2026-12-28

**🎯 OPIc 배경 설문 실제 구성 · 난이도 · 영문/한글 전환**

- [Feat] components/OpicSurveyDialog.tsx · lib/opicSurvey.ts — 배경 설문을 실제 OPIc 구성으로 바꿨다: Part 1 직업 · Part 2 학생/수강 · Part 3 거주 · Part 4 여가(2개 이상)·취미·운동·휴가/출장(각 1개 이상, 총 12개 이상), 난이도 자가 평가 1~6단계 선택 추가. 한글/English 전환 버튼으로 문항·선택지·난이도 설명까지 영문으로 볼 수 있고 고른 언어는 기기에 기억한다
- [Infra] 버전 v3.6.14 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.13 — 2026-12-28

**🧹 전체 진도 카드 제거 · 기록 수치 크게**

- [UI] components/DashboardTab.tsx — 대시보드 전체 진도 카드를 없앴다 (빠른 시작·함께 배우는 사람은 그대로, 헤더·앱 소개 문구도 맞춤)
- [UI] components/StatsTab.tsx · index.css — 기록 화면 수치를 크게·대비 있게: 맞힌 단어·패턴 숫자 확대와 진행 막대·%, 카테고리·유형 개수는 파란 알약 배지, 진행율 숫자와 막대 확대
- [Infra] 버전 v3.6.13 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.12 — 2026-12-28

**🧹 대시보드 학습 콘텐츠 카드 제거**

- [UI] components/DashboardTab.tsx — 대시보드의 학습 콘텐츠 총 개수 카드를 없앴다 (기록·설정의 콘텐츠 개수는 그대로)
- [Infra] 버전 v3.6.12 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.11 — 2026-12-28

**➕ 추가 메뉴 닫기**

- [Fix] components/TutorialTab.tsx — 카테고리 화면 + 상세 메뉴를 열어 둔 채 다른 단계·유형·카테고리로 옮기면 메뉴를 닫는다. 메뉴 밖을 누르거나 Esc 를 눌러도 닫힌다
- [Infra] 버전 v3.6.11 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.10 — 2026-12-28

**🔢 카테고리별 다이얼로그 수치**

- [Feat] components/TutorialTab.tsx — 카테고리(상황) 카드마다 푼 다이얼로그/전체 개수를 보여 준다. 전체는 기록 메뉴와 같은 기준(레슨 1개 + 다른 대화 세트, 내·공유 다이얼로그 포함)이고 OPIC 질문 유형·상황 버튼에도 같은 수치를 붙였다
- [UI] components/TutorialTab.tsx — 유형 목록 항목의 완료/전체 숫자 개수는 뺐다
- [Feat] components/OpicSurveyDialog.tsx · lib/opicSurvey.ts — 기존 OPIC 시험 메뉴 안에 실제 시험 같은 배경 설문(직업·거주·여가·취미·운동·여행)을 추가했다. 답은 이 기기에 저장되고 카테고리 화면에 요약과 내 설문 배지가 보인다
- [Feat] data/exam-bank.ts — 설문 답이 있으면 실전 OPIC 질문이 고른 유형에 맞는 상황·낱말의 질문으로만 나온다 (맞는 질문이 적으면 맞는 것부터 앞에 둔다)
- [Infra] 버전 v3.6.10 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.9 — 2026-12-28

**✨ AI 자동생성 팝업 드롭다운**

- [UI] components/AiGenerateDialog.tsx — 카테고리 선택과 만들 개수를 버튼 목록에서 드롭다운으로 바꿨다
- [UI] components/AiGenerateDialog.tsx — 기존 스크립트 개수 숫자를 빼고 겹치지 않게 생성한다는 안내만 남겼다
- [Infra] 버전 v3.6.9 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.8 — 2026-12-28

**🗂️ 기록에 카테고리별 다이얼로그 개수**

- [Feat] components/StatsTab.tsx · lib/dashboard.ts — 기록 요약에 카테고리별 다이얼로그 카드를 추가했다. 유형(생활영어·OPIC 시험 등)마다 묶어 카테고리 이름과 그 카테고리에서 열 수 있는 다이얼로그 총 개수를 보여 주고, 유형 합계와 전체 총 개수도 함께 보인다
- [Feat] lib/dashboard.ts — 개수는 레슨 1개 + 다른 대화 세트 수로 세고, 기본 카테고리에 내가 넣은 다이얼로그와 공유 받은 다이얼로그, 내 카테고리·내 항목까지 모두 포함한다
- [Infra] 버전 v3.6.8 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.7 — 2026-12-28

**✨ AI 자동생성 — 카테고리에 새 스크립트**

- [Feat] components/TutorialTab.tsx · components/AiGenerateDialog.tsx — 카테고리 화면 + 메뉴에 AI 자동생성 추가. 카테고리 선택 버튼과 만들 개수(1~5개)를 고르고 생성하기를 누르면, 대사·한글 번역·해설·연습문제 5개까지 갖춘 새 스크립트를 만들어 그 카테고리에 내 다이얼로그로 추가한다
- [Feat] lib/aiScript.ts · lib/aiReview.ts — 프롬프트에 그 카테고리의 기존 스크립트(제목·장면·대표 대사)를 전부 넣어 같은 상황·제목·대사를 다시 만들지 않게 하고, 제목·대사가 겹치면 버리고 최대 3번까지 다시 생성한다. 설정에서 고른 AI(Codex·Claude·Gemini)로 호출한다
- [Infra] 버전 v3.6.7 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.6 — 2026-12-28

**🤖 설정 AI 연결 (리치봉봉 방식)**

- [UI] components/SettingsTab.tsx — 설정의 AI 검토 연결을 리치봉봉처럼 AI 연결로 바꿨다. 사용할 AI(Codex·Claude·Gemini)를 먼저 고르면 그 AI의 키·모델 칸만 보이고, 배지에 연결된 AI 이름이 뜬다. Gemini 모델 불러오기는 그대로다
- [Feat] lib/aiReview.ts · App.tsx — AI 검토가 고른 AI로 호출된다. 기존 Gemini 키·모델은 그대로 유지되고, 키는 이 기기에만 저장된다
- [Infra] 버전 v3.6.6 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.5 — 2026-12-28

**🏷️ 유형 목록 안내 문구 제거**

- [UI] components/TutorialTab.tsx · src/index.css — 유형 목록에서 생활영어·OPIC 시험 등 항목 이름 아래에 있던 설명 문구를 없앴다. 아이콘·이름·진행 숫자만 보인다
- [Infra] 버전 v3.6.5 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.4 — 2026-12-28

**🏷️ 모드 탭 → 유형 · 카테고리 빈 안내·숫자 제거**

- [UI] components/TutorialTab.tsx · components/ExamTab.tsx — 튜토리얼 학습과 실전 모드의 첫 단계 탭 이름을 모드에서 유형으로 바꿨다 (유형 → 카테고리 → …)
- [UI] components/Header.tsx · components/StatsTab.tsx · data/info.ts — 헤더 안내·빈 목록 안내·기록의 유형별 표기와 앱 소개 문구도 같은 이름으로 맞췄다. 실전 모드·화면 모드 이름은 그대로다
- [UI] components/TutorialTab.tsx — 카테고리 화면의 "아직 이 유형의 다이얼로그가 없어요" 빈 안내와 상황 카드마다 붙던 완료/전체 숫자(0/1 같은 표시)를 없앴다. 다 마친 카드의 ✅ 표시는 그대로다
- [Infra] 버전 v3.6.4 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.3 — 2026-12-28

**🎓 튜토리얼 초급·중급·고급 · 다음 수업 바로가기 제거**

- [UI] components/TutorialTab.tsx — 튜토리얼 학습 모드·카테고리 화면의 난이도 탭(전체 · 초급 · 중급 · 고급)을 없앴다. 카테고리는 등급으로 거르지 않고 전부 보여 주고, 다이얼로그 변경은 모드 안 다른 다이얼로그 중에서 무작위로 고른다
- [UI] components/TutorialTab.tsx · components/DashboardTab.tsx · App.tsx — 튜토리얼 모드·카테고리 화면과 대시보드의 다음 수업 바로가기 카드를 없앴다. 연습을 마친 뒤 다음 수업으로 이어 가는 버튼은 그대로다
- [Docs] data/info.ts — 앱 소개·학습 방법에서 난이도 탭 안내를 뺐다
- [Infra] 버전 v3.6.3 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.2 — 2026-12-28

**📴 오프라인 모드 — 인터넷 없이도 앱 열기 (리치봉봉과 같은 방식)**

- [Feat] public/sw.js · src/main.tsx — 서비스 워커로 화면 파일을 기기에 저장한다. 한 번 열어 본 뒤에는 인터넷이 없어도 앱이 열리고, 학습 콘텐츠·진도는 원래 기기 저장소(localStorage)에 있어 그대로 보인다. 화면 이동은 네트워크 먼저·실패하면 저장본, 해시 붙은 빌드 파일(assets/)은 저장본 먼저, Supabase 등 다른 주소 요청은 건드리지 않는다
- [UI] App.tsx · src/index.css — 오프라인이면 화면 위에 "오프라인 · 기기에 저장된 내용으로 보고 있어요" 안내 바를 띄우고, 다시 연결되면 사라진다
- [Infra] 버전 v3.6.2 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.6.1 — 2026-12-24

**✏️ 다이얼로그 말풍선 확대 제거 · 다크모드 글자 대비 · 문장 패턴 전환 깜빡임 · 생활영어 통합 · 모드 목록·다이얼로그 변경 단추 수정**

- [Fix] components/TutorialTab.tsx · src/index.css — 다이얼로그 말풍선을 누르면 커지던 확대 효과를 없앴다. .bubble-row 의 확대 상태 클래스 is-open 을 걷어내고, v3.0.1 의 .turn-dialog .bubble.is-ko-open .bubble-en(17.5px) · .bubble-ko(16px) · .bubble-note(15px) · .bubble-note-tag(11.5px) · .bubble-row.is-open .bubble-who(11.5px) · .bubble-ko-hint(10px) font-size 덮어쓰기와 v3.0.0 의 한글 해석 15px 규칙을 삭제했다. 말풍선을 누르면 해설(한글 해석 + 표현 설명)만 같은 글자 크기로 아래에 붙는다(.turn-dialog .bubble-ko 고정 13px · .bubble-en 15px 유지, 🔊 듣기 동작 유지)
- [Fix] src/index.css — 다크모드 다이얼로그 글자 대비. .bubble-note 가 라이트용 #1b64da 를 그대로 써 어두운 바탕에서 묻히던 것을 :root[data-theme="dark"] (및 prefers-color-scheme 다크 :root:not([data-theme])) 에서 #b9d6ff 로 바꾸고, 파란 ‘나’ 말풍선(.turn-dialog .is-me .bubble) 안 표현 상자는 흰 바탕 + #1b64da 를 유지하게 다시 잡았다. 화자 이름(.bubble-who) · 해설 힌트(.bubble-ko-hint)는 --ink-2(#c9d1da), ‘나’ 말풍선 그라디언트와 .btn.primary · .turn-nav .btn.primary 는 #2a72e0 로 내려 흰 글자 대비를 4.5:1 이상으로 올렸다
- [Fix] lib/useQuiz.ts — 문장 패턴 필터 칩(전체 · 관광·여행 · 일상·회화 · OPIc)을 바꿀 때 ‘이번 판 끝’(.quiz-done) 카드가 한 프레임 번쩍이던 문제. resetKey 가 바뀐 렌더에서 옛 pool 의 문제 id 가 새 byId 에 없어 engine.q 가 null 이 되고, useEffect 가 커밋 뒤에 setState(initState(...)) 하던 것을 렌더 중 파생 상태 조정(stateKey 비교 → setState(initState(pool, mode)))으로 바꿔 화면을 그리기 전에 새 문제가 정해진다. 같은 훅을 쓰는 단어(WORD_FILTERS) · 복습(kind) 칩 전환도 함께 고쳐졌다
- [UI] components/TutorialTab.tsx · src/index.css — 튜토리얼 모드(상황 선택) 카드를 2열 그리드에서 1열 세로 목록으로 바꿨다. 한 행 = 왼쪽 아이콘(.mode-ico 42px) · 가운데 이름/설명(.mode-txt) · 오른쪽 완료/전체 진행률(.mode-count) · ›(.mode-chev). #tab-course 로 한정해 실전 모드 화면의 .mode-card 는 그대로 둔다
- [Feat] data/tutorial.ts · lib/types.ts · lib/difficulty.ts · App.tsx — 관광여행(tour) + 느낌·경험 말하기(feel)를 생활영어(life) 하나로 통합했다. TUTORIAL_MODES 는 생활영어 하나만 노출하고 lessonsForMode('life') · categoriesForMode('life') · findLesson('life') 가 두 저장 모드(tour · feel)의 레슨(10+3)과 내 항목·공유 항목을 합친다. 레슨 id · DB 행 · 완료 키(eng_tut_done_<lesson.id>)는 그대로이고, 진행률(tutorialProgress)과 난이도(difficultyOf)도 합산 목록(13레슨 → 초급 5 · 중급 4 · 고급 4) 기준으로 다시 나뉜다. 생활영어에서 새로 만드는 내 다이얼로그는 카테고리에 따라 tour/feel 로 저장하고, 실전 모드(EXAM_MODES)는 관광·느낌·OPIc 세 모드를 그대로 둔다
- [Fix] components/TutorialTab.tsx · src/index.css — 다이얼로그 탭 우측 상단 다이얼로그 변경(🔄) 단추의 아이콘 위치를 고쳤다. 설정 팝업의 .set-btn 클래스와 겹쳐 padding 13px 12px · width 100% 가 덮어써 아이콘이 한쪽으로 밀리던 것을 .dialog-change 로 분리하고, 🔄 이모지 대신 선 아이콘(IconRepeat · .dialog-change-ico 17px)을 inline-flex 가운데 정렬(padding 0 · align-items center · justify-content center)로 두었다
- [Feat] components/TutorialTab.tsx · lib/difficulty.ts — 등급별 무작위 다이얼로그. 고른 난이도를 eng_tut_level 에 남기고(loadDifficultyFilter · saveDifficultyFilter), 다이얼로그 변경은 pickRandomLesson(mode, diff, 지금 레슨 id)으로 그 등급 풀에서만 고르며 지금 보고 있는 레슨은 뺀다(후보가 그 레슨뿐이면 같은 레슨의 다른 대화 세트로). 다음 수업 히어로(App.startNextLesson · DashboardTab.nextLesson)도 저장된 등급을 따른다
- [Test] scripts/dom-run.cjs 636항목 — 말풍선을 눌러도 is-open 확대 상태 · scale 인라인 없음, 다크모드 CSS 규칙(.bubble-note #b9d6ff · is-me 표현 상자 · #2a72e0 · prefers-color-scheme), 패턴 필터 칩을 바꾸는 동안 MutationObserver 로 .quiz-done · 빈 카드가 스치지 않는지, 모드 카드 6개 1열 목록(생활영어 · 관광/느낌 통합) · 생활영어 13레슨 5/4/4 등급 · 다이얼로그 변경 단추 아이콘 정렬 · 등급(초급·고급) 안에서만 무작위 선택과 현재 레슨 제외를 확인
- [Infra] 버전 v3.6.1 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화. 피클 미니앱은 수정하지 않았다

## v3.6.0 — 2026-12-23

**🎨 리치봉봉 v1.19.98 UI로 전면 맞춤 + 스픽(Speak) 스타일 학습 화면 · 튜토리얼 초급·중급·고급 · 4단계**

- [Style] src/index.css — 리치봉봉(couples_budget v1.19.98) 공통 스타일 이식. src/assets/fonts 의 NanumSquareRound L/R/B/EB woff2 를 번들에 넣고 실제로 그려지는 글자만 unicode-range 로 한정한 @font-face 4개와 --font 토큰을 적용해 드문 음절이 빈 글자로 사라지지 않게 했다
- [Style] src/index.css — :root / :root[data-theme="light"] / :root[data-theme="dark"] / @media (prefers-color-scheme: dark) :root:not([data-theme]) 토큰을 리치봉봉 최신 값으로 맞췄다. 라이트는 파스텔 바탕(--paper #edf2fe · --paper-2 #f3f6fe · --card #ffffff · --line #eef1f6 · --line-2 #e3e8f0), 다크는 #17171c · #23242b · #1f2027 · #2a2b33 · #34363f · --ink-2 #c9d1da · --ink-3 #aab3bf, 액센트는 토스 블루(#3182f6 / 다크 #4593fc)를 유지했다
- [Style] src/index.css — body 와 고정 레이어 body::before 에 연핑크·연하늘·라일락 파스텔 바탕 그라디언트를 깔고(다크에서는 제거), .card 는 border 0 · radius 22px · 옅은 1px 링 + --shadow, .menu-btn 은 top 12px · left 10px · 40px 원형 · --float-bg + blur + --line 테두리로 리치봉봉과 맞췄다
- [Fix] src/index.css — 입력 칸 글자색 고정(input · textarea · select color/-webkit-text-fill-color var(--ink), ::selection, ::placeholder, 자동완성 배경)과 iOS Safari 입력 확대 방지(@supports (-webkit-touch-callout: none) 에서 확인·단일 줄 입력 16px)를 적용했다 (리치봉봉 v1.19.73 · v1.18.3)
- [UI] index.html — eng_theme 저장값(없으면 기기 다크 여부)을 화면을 그리기 전에 읽어 html[data-theme] 과 theme-color(#EDF2FE / #17171C)를 붙이는 깜빡임 방지 인라인 스크립트를 넣고 viewport 에 maximum-scale=1.0, user-scalable=no 를 더했다. src/lib/theme.ts 의 applyTheme 도 theme-color 를 테마에 맞춰 바꾼다
- [UI] components/SidePanel.tsx · components/Icons.tsx — 리치봉봉 v1.19.98 서랍과 같은 한 줄 메뉴. 번호·상위 제목·'보는 중' 배지·부제를 걷어내고 색 톤 선 아이콘(tp-sec-ico dr-nav-ico: 대시보드·튜토리얼 학습·단어·문장 패턴·실전 모드·표현 복습·기록·설정 8개 — IconHome·IconChat·IconBook·IconLayers·IconMic·IconRepeat·IconChart·IconGear 신설) + 한 줄 이름만 배치했다. 맨 아래 설정 앞에는 구분선, 서랍 머리에는 앱 아이콘 + 이름 + 버전 배지, 바닥에는 `서비스 소개` 한 줄(InfoDialog 의 4탭)을 두었다
- [UI] components/SettingsTab.tsx · src/index.css — 설정 화면을 리치봉봉 v1.19.98 SettingsView 와 같은 구조로 바꿨다. 맨 위 계정 카드(set-me · 아바타 · 이름·이메일 · Google로 로그인/로그아웃) 아래에 설정 줄(set-row + set-badge + chevron) 여섯 개(내 기록 공유 · 화면 모드 · AI 검토 연결 · 학습 기록 · 영어 음성 · 학습 콘텐츠)를 두고, 누르면 SettingsDialog(set-dialog) 팝업에서 바꾼다 — 화면 모드는 라이트/다크 견본 카드(set-modes · set-mode-swatch · IconCheck), 공유는 .switch 스위치, AI 연결은 Gemini API 키(눈 아이콘으로 보기/숨기기) · 모델 선택 · 모델 불러오기 · 연결 방법 안내(set-tip), 학습 기록은 초기화 확인(set-ask), 앱 안내 줄은 서비스 소개 · 변경이력. 기존 설정의 기능(eng_theme · eng_gemini_key/model/models · 공유 토글 · 콘텐츠 다시 불러오기)은 그대로다
- [UI] components/InfoDialog.tsx · components/ChangelogDialog.tsx — 서비스 소개 팝업을 네 탭(앱 소개 · 학습 방법 · 기록과 개인정보 · 변경이력)으로 늘리고 탭을 바꾸면 본문을 맨 위로 되돌린다. ChangelogBody 를 ChangelogDialog 에서 분리해 팝업 탭과 변경이력 팝업이 함께 쓴다
- [Fix] App.tsx — 메뉴(화면)를 바꿀 때 useLayoutEffect 로 스크롤을 맨 위로 되돌리고, 같은 메뉴를 다시 골라도 viewScrollReset 으로 되돌린다(리치봉봉 v1.19.86). 왼쪽 가장자리 스와이프로 서랍을 열 때는 is-locked 뿐 아니라 열린 모달([aria-modal="true"])이 있으면 열지 않는다(리치봉봉 v1.19.97)
- [UI] components/DashboardTab.tsx · src/index.css — 스픽 홈 감성. 오늘의 현황 블루 카드 안에 🔥 연속 학습 배지와 오늘의 목표 10문제 진행바(.dash-goal)를 넣고, 그 아래에 큰 블루 '다음 수업 바로가기' 히어로(.card.speak-next — 다음 미완료 레슨 제목 + 시작하기 pill)를 두었다. 빠른 시작 4개 카드는 터치 영역을 키우고 진행 배지·미니 진행 막대(.dash-q-meta · .dash-q-badge · .dash-q-bar)를 붙였다
- [UI] components/TutorialTab.tsx · src/lib/difficulty.ts · src/lib/tutorialProgress.ts — 튜토리얼을 4단계(모드 → 카테고리 → 다이얼로그 → 연습)로 줄이고 실전 단계를 없앴다. 모드·카테고리 화면에 다음 수업 히어로(.speak-next-course)와 난이도 탭(전체 · 초급 · 중급 · 고급 — 완료/전체·%·미니 막대)을 넣었다. 난이도는 DB 변경 없이 difficultyOf 가 모드 안 레슨 순서를 3등분해 초급/중급/고급을 배정하고 내 노래·다이얼로그는 초급으로 모든 레슨을 빠짐없이 덮는다. 카테고리 목록은 스픽 스킬 말풍선 코스 경로(.cat-card — 완료 = 블루 채움 + ✅ · 다음 차례 = 블루 링 펄스 + ▶ · 미시작 = 화이트 버블 · cat-prog 완료율)로 바꿨고 난이도 탭이 카테고리를 거른다
- [UI] components/TutorialTab.tsx · App.tsx — 다이얼로그·연습 단계에 상단 얇은 진행바(.speak-bar), 큰 타이포의 말풍선, pill 형 이전/다음·단계 버튼, 연습 문제 카드를 적용했다. 튜토리얼 실전 제출 대신 마지막 연습 5문항을 모두 풀면 App.completeTutorialLesson 이 eng_tut_done_<lesson.id> · 연속 학습일을 저장하고 🎉 학습 완료! 축하 배너(.done-cheer)와 '다음 수업 →' 버튼이 나온다. 사이드 메뉴의 실전 모드와 AI 검토 · 기록의 실전 기록은 그대로다
- [UI] components/QuizCard.tsx · components/ExamTab.tsx · components/PracticeStage.tsx · src/index.css — 단어·문장 패턴·복습 4지선다와 실전을 스픽 플래시카드처럼 다듬었다. 문제를 26px 가운데 큰 글씨(.quiz-prompt), 보기는 높이 56px 둥근 카드(정답 = 그린 소프트 · 오답 = 레드 소프트), 다음 버튼은 pill(.quiz-next); 실전은 상단 진행바 · 24px 질문 · 큰 답변 칸 · pill 제출 · pill AI 검토 버튼으로 바꿨다
- [Docs] src/data/info.ts — 튜토리얼 4단계 · 난이도 탭 · 연습 완료 기준 학습 완료 · 새 설정 팝업 구조로 앱 소개·학습 방법 안내를 고쳤다
- [Test] scripts/dom-run.cjs 594항목 — 나눔스퀘어라운드 @font-face·unicode-range, 파스텔 바탕·다크 토큰·카드·입력 글자색 고정·iOS 16px, index.html data-theme 부트 스크립트와 theme-color, 서랍 한 줄 메뉴 8개·아이콘·버전·서비스 소개 4탭, 설정 계정 카드·줄 8개와 팝업(화면 모드 견본·공유 스위치·AI 키/모델·초기화 확인), 스픽 히어로·진행바·빌 카드 is-done/is-next, 난이도 탭 필터와 합계 일치, 스텝퍼 4단계와 연습 완료 → 학습 완료·축하 배너를 확인
- [Infra] 버전 v3.6.0 — version.ts · package.json · 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화. 피클 미니앱은 수정하지 않았다

## v3.5.6 — 2026-12-16

**🎲 튜토리얼에 들어올 때 대화를 무작위로 — 늘 0번(첫 세트)이 아니라 그 레슨의 세트 중 하나로 시작**

- [Fix] components/TutorialTab.tsx — 레슨에 들어올 때 setIdx 를 늘 0 으로 돌리던 입장 효과(useEffect [lessonId, focusSetId])가 이제 pickSetIndex(sets.length, avoid) 로 세트를 고른다. 세트 목록은 lib 가 아니라 data/tutorial.ts 의 lessonSets 그대로 0번(레슨 자체) + variants(다른 대화) + customVariantsFor 로 붙은 내 다이얼로그까지 합친 것이라, 카테고리를 골라도 매번 같은 첫 대화가 나오던 순서 고정이 사라진다
- [Fix] data/tutorial.ts — pickSetIndex(total, avoid) 추가 — Math.floor(Math.random() * total) 균등 무작위로 고르고, avoid(직전에 보던 세트 번호)가 나오면 0..total-2 를 avoid 위로 밀어 올려 남은 세트 중에서 다시 고른다. 그래서 같은 레슨을 다시 열어도 방금 본 대화가 또 나오지 않고, 세트가 0~1개인 레슨은 그대로 0번이다
- [Fix] components/TutorialTab.tsx — 카테고리 카드를 다시 눌러도 새 대화로 시작하도록 enterLesson · enterSeq 를 넣었다. 같은 catId 를 다시 고르면 lessonId 가 그대로라 입장 효과가 돌지 않으므로 enterSeq 를 올려 한 번 더 고르게 하고, OPIC 상황 단추(onSit)도 같은 상황을 다시 누를 때 같이 돈다. 새 레슨은 lessonId · 새 진입은 enterSeq 가 입장 효과를 깨운다
- [Fix] components/TutorialTab.tsx — 세트를 지켜야 하는 경우는 그대로 뒀다. 다이얼로그 → 연습 → 실전 단계 이동(onStep)과 방금 만든 항목 열기(focusSetId)는 고른 세트를 바꾸지 않고, 🔄 다른 대화(switchSet)는 lastSet 에 고른 번호를 남겨 다음에 그 레슨을 다시 열 때 그 세트를 피한다(예전 switchSet 의 setSetIdx 업데이터 안 무작위 선택은 pickSetIndex 로 합쳤다)
- [Feat] 미니앱 index.html — resetTutorialDialog 가 state.tutSet = 0 으로 되돌리던 것을 pickSetIndex(tutorialSets(tutorialLesson()).length, 직전 세트) 로 바꿔, setTutorialCat · setTutorialSit · setTutorialMode 로 레슨에 들어올 때마다 무작위 세트로 시작한다. state.tutSetFor 에 그 세트가 어느 레슨의 것인지 남겨 같은 레슨을 다시 열 때만 직전 세트를 피하고, openItem · 🔄 [data-tut-set] 도 tutSetFor 를 같이 맞춘다
- [Test] scripts/dom-run.cjs 578항목 · tools/mini-english-dom-run.cjs 418항목 — pickSetIndex 가 직전 세트(3번)를 피하면서 0~total-1 범위에서 11가지 세트를 골고루 고르는지, 세트가 0~1개면 0번인지, 호텔 카테고리를 8번 다시 눌러도 늘 0번이 아니고 직전 대화와 겹치지 않으며 그 레슨의 세트 중 하나인지, 연습·실전을 다녀와도 같은 세트인지 확인
- [Fix] scripts/dom-run.cjs · tools/mini-english-dom-run.cjs — 시작 세트가 무작위가 되면서 0번 세트를 전제하던 기존 검사(말풍선 한국어 해석 · 아쉬움 첫 화자 · 아쉬움 개념 대화)가 흔들리지 않도록, 화면의 장면 제목(.scene-title)으로 그 세트를 찾는 shownSet · 대사 화자의 역할을 읽는 speakerOf 로 비교하도록 고쳤다
- [Infra] 버전 v3.5.6 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력 동기화

## v3.5.5 — 2026-12-16

**🗑️ 실전 기록 삭제 단추 · 풀었던 문제 늘 보이기 — 카드마다 🗑️ 삭제(한 번 더 확인) · 영어 질문 + 한국어 해석 함께 표시**

- [Feat] components/ExamLogTab.tsx — 실전 기록 카드 머리에 🗑️ 삭제 단추(.exam-log-del)를 바로 보이게 넣고, 접힌 'AI 검토 다시 보기' details 안에만 있던 삭제 단추를 밖으로 옮겼다. 누르면 카드 안에 확인 줄(.exam-del-ask: 취소 · 정말 삭제 .exam-del-yes)이 열리고, 정말 삭제를 누르면 App.removeExamRecord → lib/storage removeExamRecord 가 eng_exam_log 에서 그 기록을 지워 기록 화면을 다시 그린다
- [Feat] 실전 기록 삭제 동기화 — removeExamRecord 가 changed() 를 불러 로그인 상태에서는 lib/cloud queueSync → es_user_progress.progress.eng_exam_log 에서도 지운 기록이 빠진다
- [UI] components/ExamLogTab.tsx — 카드마다 풀었던 문제를 접지 않고 늘 보이도록 .exam-log-q-block 안에 영어 질문(.exam-log-q) 과 한국어 해석(.exam-log-q-ko, record.qKo)을 함께 표시하고, 내 답변 · AI 검토 · 모범 답변은 그대로 둔다
- [UI] src/index.css — 카드 머리를 .exam-log-tags(배지 · 날짜 · 점수 묶음) + 오른쪽 🗑️ 삭제(.exam-log-del) 로 나눠 390px 에서도 삭제 단추가 늘 보인다. .exam-log-del · .exam-del-ask · .exam-del-yes 는 --red-soft · --red · --surface 토큰으로 화이트 · 다크 모드 대비를 유지한다
- [UI] 실전 기록 안내 문구 — '최근 40건까지 이 기기에 저장돼요. 카드마다 풀었던 문제와 내 답변이 보이고, 🗑️ 삭제로 한 건씩 지울 수 있어요.' 로 바꿔 삭제 위치를 알린다 (components/ExamLogTab.tsx · 미니앱 renderExamLog)
- [Feat] 미니앱 index.html — renderExamLog 에 같은 카드 머리 · 🗑️ 삭제(확인 줄: data-log-remove-cancel · data-log-remove-yes) · 풀었던 문제(영어 질문 + 한국어 해석) 표시를 적용하고, submitExam 이 실전 기록에 mode · modeLabel 도 함께 저장해 .type-badge.is-mode 모드 배지를 보여 준다
- [Fix] 미니앱 index.html — renderExamLog 가 부르던 examModelHtml 정의가 빠져 실전 기록 카드를 그리면 ReferenceError 가 나던 문제를 고쳐, 웹 ExamLogTab 과 같은 모양의 모범 답변 상자(.exam-model · .exam-model-head · .exam-model-en · .exam-model-ko · 🔊 data-log-speak)를 되살렸다
- [Test] scripts/dom-run.cjs 568항목 · tools/mini-english-dom-run.cjs 407항목 — 실전 기록 카드의 영어 질문 · 한국어 해석이 details 밖에서 늘 보이는지, 카드마다 🗑️ 삭제 단추가 접힌 영역 밖에 있는지, 한 번 더 묻고 취소/정말 삭제로 eng_exam_log · es_user_progress 에서 지워지는지, 미니앱 모범 답변 상자(examModelHtml), 테마 토큰 CSS 확인
- [Infra] 버전 v3.5.5 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.5.4 — 2026-12-16

**🎨 ☰ 메뉴 버튼 색상 수정 — 기기 설정이 아니라 화면 테마(화이트·다크)를 따르게 · iOS 기본 버튼 모양 제거**

- [Fix] 상단 고정 ☰ 메뉴 버튼(.menu-btn) 바탕이 rgba(255, 255, 255, 0.94)로 박혀 있고, 다크 전환만 @media (prefers-color-scheme: dark)로 해 기기 설정에만 반응했다. 화면을 ☀️ 화이트 모드로 둬도 아이폰이 다크 모드면 ☰ 원이 #1B1F27로 까맣게 칠해지고 그 위 아이콘은 --ink(#191F28)라 검은 덩어리로 보였고, 반대로 🌙 다크 모드를 골라도 기기가 라이트면 흰 원 위 밝은 아이콘이 되어 거의 보이지 않았다 (src/index.css · 미니앱 index.html)
- [Fix] :root · :root[data-theme="light"] · :root[data-theme="dark"] · @media (prefers-color-scheme: dark) :root:not([data-theme]) 에 --menu-bg(라이트 rgba(255,255,255,0.94) · 다크 rgba(27,31,39,0.94)) · --menu-shadow 토큰을 추가하고, .menu-btn 은 background: var(--menu-bg) · color: var(--ink) · border: 1px solid var(--border) · box-shadow: var(--menu-shadow) 로 화면 테마 토큰만 읽는다
- [Fix] iOS Safari 기본 <button> 모양(회색 바탕·검정 글자)이 남지 않도록 .menu-btn 에 -webkit-appearance: none; appearance: none; font: inherit; 를 명시하고, 아이콘 SVG(stroke="currentColor")는 .menu-btn svg { color: inherit } 로 테마 글자색을 따라가게 했다
- [UI] 머리·사이드 패널의 아이콘 단추(.head-icon · .icon-btn · .drawer-head .icon-btn)는 이미 var(--surface) · var(--ink-sub) · var(--border) 를 쓰고 있어 양쪽 테마 모두 그대로 대비가 살아난다 — 색 고정값 없음을 확인
- [Fix] 기기 설정만 보던 나머지 다크 규칙 5묶음(.seg-btn.is-on · .dr-account/.share-switch/.share-knob/.others-sum > div · .dash-review-ico/.dash-fill · .course-stepbar/.bubble-note · .job-bar/.cat-edit-ask/.cat-shared-badge)도 :root[data-theme="dark"] 에 적용하고, 기기 설정용은 @media (prefers-color-scheme: dark) { :root:not([data-theme]) … } 로 한정해 화이트 모드를 골랐는데 어두운 규칙이 덮이던 문제를 없앴다 (src/index.css · 미니앱 index.html)
- [Feat] 🎉 학습 완료! 축하 배너 — 튜토리얼 실전 답변을 제출하면 화면 가운데에 .done-cheer 레이어(카드 .done-cheer-card · 🎉 .done-cheer-emoji · 제목 .done-cheer-title '학습 완료!' · 안내 .done-cheer-sub '이 레슨을 모두 마쳤어요' · 색종이 12조각 .done-cheer-confetti i)가 cheerPop(튀어오름) · cheerBounce(🎉 바운스) 애니메이션으로 나타나고 2.35초 뒤 cheerOut 으로 사라진다(React 는 2.8초 타이머로 내림). 바탕 var(--surface) · 테두리 var(--border) · 제목 var(--blue-ink) · 안내 var(--ink-sub) 로 화이트·다크 모드 모두 대비가 살아나고, prefers-reduced-motion 에서는 색종이를 끄고 카드만 보여 준다 (components/PracticeStage.tsx celebrate · src/index.css · 미니앱 index.html doneCheerHtml)
- [UI] 답변 제출 버튼 표기 — 튜토리얼 실전 제출이 끝나면 비활성 버튼이 '제출 완료 ✓' 대신 '✓ 학습 완료' 로 바뀐다. PracticeStage 새 프롭 doneLabel(기본 '제출 완료 ✓') 을 TutorialTab 이 lesson && isTutDone(lesson.id) ? '✓ 학습 완료' : undefined 로 넘기고, 실전 모드(exam)는 '제출 완료 ✓' 그대로 둔다 (components/PracticeStage.tsx · TutorialTab.tsx · 미니앱 practiceStageHtml doneLabel · tutStepFiveHtml)
- [Test] scripts/dom-run.cjs 555항목 · tools/mini-english-dom-run.cjs 394항목 — .menu-btn 이 --menu-bg · --ink · appearance: none 을 쓰는지, 라이트/다크 --menu-bg·--ink 값, prefers-color-scheme 블록에 .menu-btn 규칙이 남아 있지 않은지 확인 + 🎉 학습 완료! 축하 배너(문구·색종이 12개·카드·테마 토큰·cheerPop/cheerOut)와 제출 뒤 버튼 '✓ 학습 완료' 표기 확인
- [Infra] 버전 v3.5.4 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.5.3 — 2026-12-16

**📊 레벨 카드를 튜토리얼 레슨 기준으로 — 레벨 · 다음 레벨까지 남은 레슨 · 머리·대시보드·다른 사람 기록까지 레슨 기준 통일**

- [Feat] lib/lessonLevel.ts 신설 — 레벨을 옛 300문장 마스터 비율에서 튜토리얼 레슨 완료 비율로 옮겼다. 문턱은 워밍업 🌱 0% · 말문 트임 💬 10% · 여행 프리패스 ✈️ 30% · OPIc IH 근접 🔥 55% · IH 마스터 👑 80%. lessonLevel(done, total) 이 지금 레벨 · 다음 레벨 · 다음 레벨에 닿는 레슨 수(nextAt) · 남은 레슨(toNext)을 돌려주고, 레슨이 늘어도 문턱이 같이 움직이도록 레슨 개수가 아니라 비율로 잡았다. 반올림 때문에 한 레슨 모자라는 경우(50레슨 중 27 = 54%)를 while 로 보정해 28레슨에서 55%가 되게 한다 (lib/lessonLevel · 미니앱 index.html)
- [UI] 기록 요약 맨 위 레벨 카드 — '12문장 마스터 · 목표 300문장 (4%)' 대신 '12/66 레슨 완료 · 튜토리얼 전체 18%' 와 '다음 레벨 여행 프리패스 ✈️까지 3레슨'(맨 위 레벨이면 '남은 레슨 N개', 레슨을 모두 마치면 '튜토리얼 전체 완료 — 모든 레슨을 마쳤어요 🎉', 레슨이 아직 없으면 불러오는 중 안내)를 보여 주고, 진행 막대 폭은 튜토리얼 진행율을 쓴다 (.level-card · .level-rank · .level-main · .level-next · .level-bar) (components/StatsTab · 미니앱 renderStats)
- [UI] 머리 배지 — '🏆 12/300 마스터' 를 '🏆 레슨 12/66' 로. Header 의 done·total 프롭을 lessonDone·lessonTotal 로 바꾸고 App 이 lib/tutorialProgress 값을 넘긴다 (components/Header · App · 미니앱 renderHeader)
- [UI] 대시보드 전체 진도 머리 — '문장 12/300 마스터' 를 '레슨 12/66 완료' 로. lib/dashboard 의 DashboardSummary.sentences 를 lessons 로 바꿔 tutorialProgress 를 읽는다 (lib/dashboard · components/DashboardTab · 미니앱 dashboardSummary)
- [UI] 사이드 서랍 — '남은 문장 N' 을 '남은 레슨 N' 으로 (components/SidePanel · App · 미니앱 renderDrawerState)
- [UI] 다른 사람 기록 — 요약 첫 칸을 '마스터 문장 / 300' 에서 '완료 레슨 / 66' 로 바꾸고(stats.tutDone·tutTotal, 칸이 없는 옛 행은 progress.eng_tut_done 목록을 세어 표시), 레벨도 저장된 문자열 대신 레슨 비율로 다시 계산한다 (components/OthersTab)
- [Feat] 계정 요약 stats — tutDone · tutTotal 칸 추가, level 은 lessonLevel(레슨 완료 비율) 로 기록. 300문장 비율로 레벨을 매기던 cloud.levelOf 를 지웠다 (lib/storage progressStats · lib/cloud currentStats)
- [Docs] 앱 소개·학습 방법 — 전체 진도·기록 안내를 레슨 기준으로 고치고 레벨 카드 설명 줄을 더했다 (data/info · 미니앱 INFO_DOCS)
- [Test] scripts/dom-run.cjs 541항목 · tools/mini-english-dom-run.cjs 380항목 — 레벨 문턱 7가지(0/50 · 5/50 · 15/50 · 27/50 반올림 보정 · 28/50 · 40/50 · 0/0), 기록 레벨 카드 문구·막대 폭·옛 문장 마스터 표기 없음, 머리·대시보드 레슨 표기, 다른 사람 완료 레슨/레벨과 옛 행 eng_tut_done 계산 확인
- [Infra] 버전 v3.5.3 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.5.2 — 2026-12-16

**✅ 튜토리얼 학습 완료 처리 · 기록 화면 정리 — 튜토리얼 학습 진행율 · 접히는 맞힌 목록 · 메뉴 4칸**

- [Feat] 튜토리얼 학습 완료 — 튜토리얼 5단계 실전 답변을 제출하면 그 레슨(mode + catId + sitId 의 lesson.id)을 eng_tut_done_<lesson.id> 로 남긴다. lib/storage markTutDone 이 중복 저장을 막고(같은 레슨은 1개), exportProgress·applyProgress 의 eng_tut_done(v3)로 계정에도 함께 올라간다 (lib/storage · App submitTutorial · components/TutorialTab)
- [Feat] 기록 요약 진행 카드 — SITUATIONS 6상황 × 50문장 기준 '상황별 마스터 진행률' 대신 튜토리얼 레슨 기준 '튜토리얼 학습 진행율'로 교체. 전체 완료/전체(%) 막대 + 모드별(관광여행 · 느낌·경험 · OPIc · 노래 · 영화 · 애니메이션 · 동화) 완료/전체 줄로 실전까지 마친 레슨이 +1 로 잡힌다 (lib/tutorialProgress · components/StatsTab)
- [UI] 실전 결과 문구 — 제출 직후 '✓ 이 레슨을 학습 완료로 저장했어요 — 기록의 튜토리얼 학습 진행율에 1개 반영됐어요.' 를 savedNote 로 보여 주고, 저장 토스트도 완료/중복을 구분한다 (components/TutorialTab · App)
- [UI] 맞힌 단어 · 맞힌 문장 패턴 카드 — 기본은 개수만 보이고, 제목 줄 버튼(.master-toggle, aria-expanded)을 누르면 그때 .master-list 전체(최대 12개)가 펼쳐지고 다시 누르면 접힌다. 화살표는 ▼/▲ (components/StatsTab · src/index.css · 미니앱 index.html)
- [UI] 기록 요약에서 '자주 틀리는 약점' 카드 제거 — StatsTab 의 weak·onPracticeWeak 프롭, App 의 weakness·practiceWeak·WEAK_TARGET 연결, 미니앱 renderWeakCard·WEAK_TAG_*·feedbackTags 를 함께 지웠다 (components/StatsTab · App · 미니앱)
- [UI] 사이드 메뉴 — 실전·복습을 학습 아래로 옮겨 ① 대시보드 ② 학습(튜토리얼 학습 · 단어 · 문장 패턴 · 실전 모드 · 표현 복습) ③ 기록 ④ 설정 네 칸으로 정리. 학습 칸 '보는 중' 표시가 exam·review 까지 포함한다 (components/SidePanel · 미니앱 드로어)
- [Docs] 앱 소개·학습 방법 — 새 메뉴 구조 · 튜토리얼 학습 진행율 · 접히는 맞힌 목록으로 안내를 맞추고 약점 안내 문장을 삭제 (data/info)
- [Test] scripts/dom-run.cjs 522항목 · tools/mini-english-dom-run.cjs 369항목 — 튜토리얼 실전 제출 → 학습 완료 저장과 중복 없음, 튜토리얼 학습 진행율 1/전체 반영, 맞힌 단어·패턴 접힘/펼침, 약점 카드 없음, 서랍 4칸과 학습 하위 5개 확인
- [Infra] 버전 v3.5.2 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.5.1 — 2026-12-16

**🔧 다이얼로그 왼쪽 말풍선 여백 — 대화 스크롤 상자의 좌우 안쪽 여백을 맞춤**

- [Fix] 개념(다이얼로그) 화면 왼쪽 말풍선(.turn-dialog .bubble-row.is-you)이 카드 왼쪽 테두리에 붙어 보이던 것 — 대화 스크롤 상자 .turn-dialog.is-scroll 의 안쪽 여백이 padding-right: 3px 뿐이라 카드 테두리에서 말풍선까지 왼쪽 17px · 오른쪽 20px 로 어긋나 있었다(390px 기준). padding: 3px 6px 로 좌우 6px 씩 맞춰 양쪽 23px (src/index.css · 미니앱 index.html)
- [Fix] 새 대화 줄 표시(.turn-dialog .bubble-row.is-fresh box-shadow 0 0 0 2px)와 키보드 포커스 테두리(.turn-dialog .bubble:focus-visible outline 2px + offset 2px = 4px)가 스크롤 상자 overflow 에 왼쪽에서 잘리던 것 — 같은 안쪽 여백으로 링과 테두리가 온전히 보인다
- [UI] 펼친 말풍선(.bubble.is-ko-open — bubble-en 17.5px · bubble-ko 16px · bubble-note 15px)도 좁아진 폭 안에서 .bubble 의 max-width: min(82%, calc(100% - 2px)) 그대로 줄바꿈 — 펼친 상태에서 말풍선이 카드 밖으로 넘치지 않는 것 확인
- [Test] scripts/dom-run.cjs · tools/mini-english-dom-run.cjs 전 항목 통과 — 개념 화면 말풍선 행 · 해설 펼치기 · 다음 대사 진행 회귀 없음
- [Infra] 버전 v3.5.1 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.5.0 — 2026-12-15

**📚 튜토리얼 카테고리별 다이얼로그 대폭 추가 — 동화 6편 · 영화 5장르 · 애니 5장면 · 관광/느낌/OPIc 보강**

- [Feat] 📖 동화 모드 — 퍼블릭 도메인 6편(토끼와 거북이 · 여우와 포도 · 미운 오리 새끼 · 벌거벗은 임금님 · 개미와 베짱이 · 사자와 생쥐)을 대화로 다시 써서 18세트. 편마다 6대사 · 중요 표현 3 · 연습 3문항 · 실전 질문 (content/tutorial-fairytale · tutorial-fairytale-2)
- [Feat] 🎬 영화 모드 — 장르 5가지 오리지널 장면(공항 재회 · 법정 수사 · 우주선 위기 · 카페 첫 만남 · 회사 발표) 15세트. 실제 작품 대사는 옮기지 않고 새로 썼다 (content/tutorial-movie)
- [Feat] ✨ 애니메이션 모드 — 판타지 · 학원물 5장면(마법 학교 입학 · 길드 모험 · 축제 불꽃놀이 · 비밀 아지트 · 스포츠 결승) 15세트 (content/tutorial-anime)
- [Feat] 관광 · 느낌 · OPIc '다른 대화' 보강 — 관광 10상황 × 2세트 · 느낌 3흐름 × 2세트 · OPIc 36조합 × 1세트 = 62세트 추가. 관광 12세트 · 느낌 12세트 · OPIc 11세트가 되어 🔄 다른 대화로 바꿔 볼 폭이 넓어졌다 (content/tutorial-tour-v350 · tutorial-opic-v350)
- [Feat] 세 모드가 기본 콘텐츠를 갖는다 — 모드 카드의 '내 다이얼로그' 배지와 '콘텐츠 준비 중' 안내가 사라지고, 장르(영화 5) · 장면(애니메이션 5) · 편(동화 6) 카테고리로 바로 들어간다. 실전 모드는 질문 은행이 있는 관광 · 느낌 · OPIc 세 모드만 (data/tutorial · TutorialTab · ExamTab)
- [Feat] 'lesson_variants' 행 — 이미 있는 레슨의 payload 를 다시 올리지 않고 '다른 대화' 세트만 더하는 콘텐츠 행. lib/contentStore 가 레슨 복사본에 이어 붙여 학습 화면이 그대로 읽는다
- [Infra] supabase/seed_v350_tutorials.sql — 이 파일 하나(보강 3행 + 새 모드 레슨 16행, on conflict do update)만 SQL Editor 에 붙여 넣으면 새 모드와 보강 대화가 DB 에 들어간다. 새로 설치할 때는 seed_content_4.sql(영화 · 애니메이션 · 동화)까지 실행
- [Test] 데이터 검증 601세트 · scripts/dom-run.cjs 501항목 · tools/mini-english-dom-run.cjs 349항목 — 새 모드 카테고리 · 다른 대화 전환 · 보강 세트 수 확인
- [Infra] 버전 v3.5.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.4.1 — 2026-12-15

**🔧 Gemini 모델 자동 폴백 · 내 키로 쓸 수 있는 모델 불러오기 · Google 오류 표시**

- [Fix] AI 검토 — 고른 모델을 이 키로 쓸 수 없으면(404) 다른 Gemini flash 모델(gemini-2.5-flash-lite → 2.0-flash → 2.0-flash-lite → 1.5-flash)로 자동으로 다시 시도하고, 실제로 답한 모델의 검토를 보여 준다 (lib/aiReview · 미니앱 app.py /api/ai-review)
- [Feat] ⚙️ 설정 → 모델 옆 '모델 불러오기' — 이 키로 generateContent 를 실제로 쓸 수 있는 모델만 Google ListModels(GET /v1beta/models)로 받아 드롭다운에 보여 준다. 키를 저장하면 자동으로 한 번 불러오고, 기본 후보도 6개로 늘렸다 (gemini-2.5-flash · 2.5-flash-lite · 2.0-flash · 2.0-flash-lite · 1.5-flash · 2.5-pro) (components/SettingsTab · lib/aiReview · 미니앱 POST /api/ai-models)
- [Fix] Google API 가 준 error.message 를 안내에 함께 보여 준다 — 400 · 403 · 404 · 429 에서 원인을 바로 알 수 있다 (예: models/gemini-2.5-pro is not found for API version v1beta) (lib/aiReview · app.py gemini_message)
- [Fix] 404 는 키 문제(400 · 403)와 달리 '모델을 이 키로 못 씀'으로 다룬다 — 키 오류는 바로 안내하고, 404 는 다음 모델로 넘어가며, 모두 404 면 '모델 불러오기로 쓸 수 있는 모델을 골라 주세요' 로 끝난다 (lib/aiReview · app.py)
- [Test] scripts/dom-run.cjs · tools/mini-english-dom-run.cjs — 404 자동 폴백(두 번째 모델 호출) · 모델 목록 불러오기 · Google 오류 메시지 표시 확인
- [Infra] 버전 v3.4.1 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.4.0 — 2026-12-15

**✨ 실전 AI 검토(Gemini) 연결 · 모델 선택 · 테마 · 다이얼로그**

- [Feat] ✨ AI에게 검토 받기 — 답을 제출한 뒤 이 버튼을 누르면 Google Gemini 가 ① 잘한 점 ② 못한 점 ③ 보완점 + 자연스러운 수정 문장을 한국어로 써 주고, 그 결과를 eng_exam_log 의 그 답변(aiReview)에 남겨 기록 → 실전 기록에서 다시 본다 (lib/aiReview · components/AiReviewBox · PracticeStage)
- [Feat] ⚙️ 설정 → 🤖 AI 검토 연결 (Google Gemini · 무료) — API 키 입력칸(비밀번호 마스킹 · 저장/지우기) + 발급 링크(aistudio.google.com/apikey) + '카드 등록 없이 무료 한도' 안내. 키는 이 기기 localStorage(eng_gemini_key)에만 두고 계정 · DB · git 에는 올리지 않는다 (components/SettingsTab)
- [Feat] AI 검토 모델 선택 — gemini-2.5-flash(기본 · 추천) · gemini-2.5-flash-lite(빠름 · 무료 한도 넉넉) · gemini-2.5-pro(정밀 · 무료 한도 적음). 고른 모델을 eng_gemini_model 에 저장하고 웹 호출·미니앱 /api/ai-review 가 그 모델로 부른다
- [Fix] 답을 제출한 직후에는 저장 확인과 ✨ AI에게 검토 받기 버튼만 — 규칙 기반 잘한 점 · 아쉬운 점 · 보완점 3단 상자를 자동으로 띄우지 않고, AI 검토를 실제로 받았을 때만 잘한 점 · 못한 점 · 보완점이 그 아래에 붙는다 (실전 모드 · 튜토리얼 실전 · 기록)
- [Fix] Gemini 무료 한도(429)·서버 오류면 gemini-2.5-flash-lite 로 한 번 더 시도하고, 키가 틀리면 '⚙️ 설정에서 키를 다시 확인해 주세요' 로 안내한다
- [Feat] 키가 없으면 '⚙️ 설정에서 무료 Gemini API 키를 넣으면 여기 바로 AI 검토 결과가 나와요' + ⚙️ 설정으로 이동 + 질문·답변 프롬프트 복사(복사가 막히면 프롬프트를 화면에 보여 줌) (components/PracticeStage)
- [UI] 단어 · 문장 패턴 퀴즈 카드 정리 — 상단 태그(단어/문장 패턴 · 종류)와 '보기 4개 중 하나를 고르세요', '…고르세요' 안내를 걷어내고 문제 문장을 카드 맨 위에 20px · 진한 글씨로 (components/QuizCard · index.css)
- [UI] 맞힌 단어/문장 패턴 초기화를 단어 · 패턴 화면에서 ⚙️ 설정 → 학습 기록으로 옮겼다 — 한 번 더 눌러 확인 (components/WordsTab · PatternsTab · SettingsTab)
- [Fix] 개념 화면 말풍선이 390px 화면 밖으로 넘치지 않게 — flex 자식 min-width:0 · box-sizing, 긴 영어 낱말은 그때만 끊는 overflow-wrap:anywhere (index.css)
- [Fix] 기록 → 실전 기록 · 튜토리얼 답변은 받은 AI 검토를 그대로 다시 보여 주고, 받지 않은 답변에는 안내 한 줄만 남긴다 (components/ExamLogTab · StatsTab)
- [Feat] ⚙️ 설정에 ☀️ 화이트 / 🌙 다크 테마 — 고른 값은 이 기기 localStorage(eng_theme)에 저장하고 html[data-theme] 로 즉시 반영해 머리 · 카드 · 말풍선 · 입력창 · 팝업이 함께 바뀐다 (lib/theme · components/SettingsTab)
- [UI] 튜토리얼 3단계 이름을 '개념' 대신 '다이얼로그' 로 — 스텝퍼 · 머리 부제 · 안내 문구 (components/TutorialTab · Header · DashboardTab · data/info)
- [Fix] 다이얼로그 화면의 ‹ Prev 는 첫 대화에서, Next › 는 마지막 대화에서 비활성화되고 흐리게 보인다 (index.css .btn:disabled)
- [Test] scripts/dom-run.cjs 482항목 · tools/mini-english-dom-run.cjs 336항목 — 테마 전환 · 다이얼로그 이름 · Prev/Next 비활성화 · 퀴즈 카드 정리 · 초기화 위치 · AI 검토 흐름
- [Infra] 버전 v3.4.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.3.0 — 2026-12-15

**🚀 문제 확장(단어 262·패턴 164·실전 질문 981) · 질문 바꾸기 · 카테고리 추가 · 연습 5문항 · 음성 안내**

- [Feat] 단어 72 → 262 · 문장 패턴 45 → 164 — OPIc 빈출·일상·여행 어휘와 문장 공식을 예문·해설·발음까지 붙여 크게 늘렸다 (content/words-extra · content/patterns-extra)
- [Feat] 카테고리별 실전 질문 은행 — 관광여행 10상황 × 50문항 · 느낌·경험 3흐름 × 50문항 · OPIc 질문 유형별 50문항 이상 (src/data/exam-tour1~3 · exam-feel · exam-opic · exam-bank). 질문은 앱 번들에 있어 DB 시드 전에도 실전 화면이 비지 않는다
- [Feat] 실전 · 튜토리얼 실전에 '🔄 질문 바꾸기' — 지금 고른 카테고리의 질문에서만 뽑고, 화면 상태는 그대로 둔 채 질문만 바뀐다. 복습장 별표(☆) 버튼은 없앴다 (components/PracticeStage)
- [UI] 답변 입력칸 안내 문구를 '배운 표현을 활용해서 답변을 해보세요' 로
- [UI] 실전 모드의 스텝퍼 · 모드/카테고리 카드 · 하단 이전/다음 바를 튜토리얼 학습과 같은 카드·간격·자리로 통일 (components/ExamTab)
- [UI] 사이드 메뉴와 모드 · 카테고리 카드 아래의 작은 설명 글(부제)을 모두 걷어냈다 — 아이콘·이름·배지만 (components/SidePanel · TutorialTab · ExamTab)
- [Feat] 카테고리 화면 + 를 두 갈래로 — ① 새 카테고리(이름만) ② 선택한 카테고리에 다이얼로그 추가(+대상 카테고리 드롭다운, 기본값은 지금 카테고리). 내 카테고리는 ✏️ 이름 수정 · 🗑️ 삭제(안의 다이얼로그는 남는다) · 등록 계정 공유 (lib/customSongs · AddCategoryDialog)
- [Feat] 연습 화면은 레슨·내 다이얼로그 모두 5문항 — 손으로 쓴 문항이 모자라면 대사에서 '이 대사의 뜻' 문항을 만들어 채운다 (lib/practice)
- [Feat] 개념 화면 전체 듣기 — 한 말풍선을 읽고 약 1초 쉬었다가 다음 말풍선으로. 정지하면 쉬는 타이머도 바로 취소 (components/TutorialTab)
- [Feat] ⚙️ 설정에 '🔊 더 자연스러운 영어 음성 듣기 (아이폰)' 안내 카드 + speechSynthesis 가 Premium · Enhanced · Siri · Ava · Samantha 같은 고품질 영어 음성을 먼저 고르도록 (lib/tts · SettingsTab)
- [Feat] 기록 · 대시보드에 지금 앱의 콘텐츠 총계(단어 · 패턴 · 튜토리얼 · 실전 질문 · 모드별 내 항목)와 모드별 실전 기록을 반영 (lib/dashboard contentSummary · StatsTab · DashboardTab)
- [Infra] supabase/seed_v330_expand.sql — 레슨은 건드리지 않고 단어 · 문장 패턴 · 상황 질문 4행만 upsert 하는 빠른 갱신 파일
- [Test] scripts/dom-run.cjs 437항목 · tools/mini-english-dom-run.cjs 301항목 — 질문 바꾸기·카테고리 은행·새 카테고리/카테고리에 다이얼로그·연습 5문항·1초 간격·부제 제거
- [Infra] 버전 v3.3.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.2.0 — 2026-12-15

**👥 등록 계정끼리 내 노래·다이얼로그 공유 · 모든 모드에서 + 로 추가**

- [Feat] 등록된 구글 계정끼리 내가 추가한 항목을 함께 본다 — 새 표 es_shared_songs(id · owner_id · owner_email · owner_name · title · mode · song jsonb)와 supabase/shared_songs.sql. RLS 는 읽기가 public.es_is_allowed() 인 계정, 쓰기가 auth.uid() = owner_id 인 줄만 (lib/sharedSongs · lib/cloud)
- [Feat] 로그인 + 등록 계정이면 내 항목을 표에 업서트하고 남의 항목을 목록에 함께 그린다 — ‘공유된 노래 · <작성자>’ 배지, 누르면 개념·연습·실전을 그대로 학습. 남의 항목에는 ✏️·🗑️ 를 달지 않는다 (components/TutorialTab)
- [Feat] ✏️ 제목 수정 — 내 카드에서 제목만 바꾸면 본문·해석은 그대로 두고 localStorage · es_user_progress · es_shared_songs 가 함께 갱신된다 (lib/customSongs renameCustomSong)
- [Feat] 모든 모드에서 + 로 내 다이얼로그 추가 — 관광여행 · 느낌·경험 · OPIC · 노래 · 영화 · 애니메이션 · 동화. ‘화자: 대사’ 형식이면 화자 이름을 읽어 카톡형 말풍선으로 나누고(첫 화자 왼쪽 · 두 번째 화자 내 쪽), 화자를 적지 않은 줄은 앞 화자로 잇는다 (lib/customSongs parseDialogScript)
- [Feat] 영화 · 애니메이션 · 동화를 정식 모드로 — ‘준비 중’으로 막지 않고 2단계 카테고리로 들어가 내 다이얼로그로 바로 학습한다 (mode movie · anime · fairytale)
- [Feat] CustomSong 에 mode 칸 — 항목이 들어간 모드의 카테고리에만 뜨고, es_shared_songs 에도 mode 를 함께 저장해 모드별로 공유된다
- [UI] 추가 단추를 카테고리 화면 오른쪽 아래 동그란 + (FAB · #3182F6 · safe-area · 단계 버튼 위)로 옮겼다 — 모든 모드에서 같은 자리
- [UI] 추가를 누르면 팝업이 바로 닫히고 해석은 백그라운드로 — 헤더 아래 얇은 진행 바 + ‘✨ “<제목>” 해석 붙이는 중... (12/40)’ + %, 끝나면 ‘✅ … 만들었어요 [열기]’ 안내 뒤 자동으로 정리된다 (App 진행 바)
- [Fix] es_shared_songs 가 아직 없어도(shared_songs.sql 미실행 · 404/PGRST205/42P01) 앱이 깨지지 않고 로컬·계정 기록 동작을 그대로 지키며 안내 한 줄만 남긴다
- [Test] scripts/dom-run.cjs 402항목 — 공유 노래·다이얼로그 로드, 남의 항목 도구 숨김, 미등록(공개 행만) 차단, SQL 미실행 폴백, 모든 모드 FAB · 화자 파싱, ✏️ 제목 수정, 백그라운드 진행 바·완료 안내
- [Test] tools/mini-english-dom-run.cjs 276항목 — 같은 흐름을 미니앱에서(FAB · 즉시 닫힘 · 상단 진행 바 · ✏️ · 모든 모드)
- [Infra] 버전 v3.2.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.1.0 — 2026-12-15

**🎤 내 노래 직접 추가 · 다이얼로그와 한글 해석을 자동으로**

- [Feat] 튜토리얼 학습 > 🎵 노래 카테고리 화면에 ‘+ 내 노래 추가’ — 로그인 여부와 상관없이 보이고, 제목과 가사를 붙여넣으면 줄마다 다이얼로그와 한글 해석을 만들어 그 곡의 개념 화면으로 바로 들어간다 (components/AddSongDialog · lib/customSongs)
- [Feat] 붙여넣은 가사를 줄 단위로 파싱 — [Intro] · [Verse 1] · [Chorus] 처럼 대괄호로 묶은 줄은 구간(part) 머리말이 되고, 빈 줄과 영어가 없는 줄은 자동으로 정리한다. 줄마다 기존 학습 포인트 생성기(lib/line-note)로 파란 설명(note)도 함께 붙는다
- [Feat] 해석 자동 생성 — 웹은 translate.googleapis.com(gtx, sl=en&tl=ko)을 먼저, 실패하면 MyMemory, 그래도 실패하면 원문만 두고 pending 으로 남겨 카드의 🔁 해석 다시로 나중에 채운다. 진행 상태 ‘해석 붙이는 중... (i / N)’
- [Feat] 내 노래도 같은 5단계 — 개념(1번째 줄부터 Next · 말풍선 펼침 · 🔊) · 연습(곡의 줄에서 만든 ‘이 줄의 뜻은?’ 문항) · 실전. 만든 곡은 목록에 🎤 내 노래 카드로 뜨고 🗑️ 삭제는 한 번 묻고 지운다
- [Feat] 내 노래는 사용자 본인 계정 데이터에만 저장 — localStorage(사용자별 칸) + es_user_progress.progress.eng_custom_songs 로 함께 올려 다른 기기에서도 같은 곡을 본다(lib/storage exportProgress·applyProgress, 처음 로그인할 때 이 기기의 곡도 계정으로 이사)
- [Fix] 저작권 — 코드·공개 번들·기본 시드에는 다른 사람의 가사 전문을 싣지 않는다. 사용자가 직접 입력한 곡만 그 사람의 저장 공간에 남는다
- [UI] 노래 모드의 잠금을 1단계 차단에서 카테고리 화면의 안내로 옮겼다 — 원곡(Queen)은 여전히 등록된 구글 계정만이지만, 내 노래는 로그인 없이도 바로 만들고 학습할 수 있다. 이미 고른 모드 카드를 다시 누르면 바로 다음 단계로 간다
- [Infra] 미니앱 app.py /api/translate 가 sl·tl 로 번역 방향을 고를 수 있다(기본은 그대로 ko→en) — 미니앱은 페이지가 바깥 네트워크에 나갈 수 없어 이 백엔드로 영어 줄 → 한국어를 받는다
- [Test] scripts/dom-run.cjs 343항목 — 내 노래 팝업 열기 · 제목/가사 입력 · 줄 수 계산 · 줄마다 번역 호출 · 개념 화면 진입(1 / 4 · 구간 머리말 · 한글 해석 · 파란 설명) · 사용자 칸 저장 · 연습 문항 · 카드/🗑️/취소 · 번역 실패 후 🔁 · 삭제 · 계정 기록 동기화
- [Test] tools/mini-english-dom-run.cjs 239항목 — 같은 흐름을 미니앱에서(api/translate sl=en&tl=ko 호출, 곡마다 한 키 저장, 🔁 재시도, 🗑️ 삭제)
- [Infra] 버전 v3.1.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.0.1 — 2026-12-15

**⏭️ 노래도 한 줄씩 · Prev/Next 하단 고정 · 펼친 말풍선 글자 확대**

- [Fix] 노래 모드도 다른 모드와 똑같이 1번째 줄부터 시작해 Next 를 누를 때마다 한 줄씩 펼쳐진다 — 처음부터 전체 가사를 펼치던 예외 분기(showAllLines · showAll)를 없애고 shownCount = lineIdx + 1 로 통일했다. Prev · Next · 전체 듣기 연동과 새로 펼쳐진 줄로 스크롤하는 동작은 그대로 (TutorialTab · 미니앱 tutStepThreeHtml)
- [UI] 개념 화면의 Prev · Next 바를 카드 맨 아래(단계 버튼 바로 위)에 고정 — 대화 상자(.turn-dialog.is-scroll)가 줄 수와 상관없이 같은 높이(min(48vh, 400px))를 차지하고 개념 카드(#tab-course .scene-card.is-art-bg)가 세로 flex 로 남는 높이를 채워, 대화가 1~2줄뿐이어도 버튼이 위로 올라오지 않고 손가락 위치가 바뀌지 않는다
- [UI] 말풍선을 눌러 펼치면 영어 본문(.bubble-en)까지 말풍선 안 전체 텍스트가 함께 커진다 — 영어 17.5px · 한글 해석 16px · 파란 설명 15px · 화자 이름 11.5px, 다시 눌러 접으면 원래 크기(영어 14px)로 돌아온다. 펼친 줄에는 is-open 클래스
- [Test] scripts/dom-run.cjs 296항목 — 노래 모드 첫 줄 1개 · Next 로 2줄 · 3줄 · 다음 구간 머리말 등장 · Prev 로 3줄, 펼친 말풍선 is-open, CSS 고정 높이와 글자 크기 검증
- [Test] tools/mini-english-dom-run.cjs 204항목 — 펼친 말풍선 영어 17.5px · 한글 16px · 설명 15px, 접으면 14px 복귀, 대화 상자 고정 높이(flex 1 0 auto · max-height 없음), 노래 전체 펼치기 예외 분기 없음
- [Infra] 버전 v3.0.1 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v3.0.0 — 2026-12-15

**🗄️ 콘텐츠 DB 이전 · 앱 가벼워짐 · 노래는 등록 계정만**

- [Feat] 학습 콘텐츠를 Supabase DB 로 — 단어 72 · 문장 패턴 45 · 300문장 · OPIc 기습질문 21 · 튜토리얼 레슨 50(대화 490세트)을 es_content_items 표로 옮기고, 앱은 lib/contentStore.ts 가 REST 로 받아 화면을 채운다. 무거운 데이터를 앱 번들에서 걷어냈다
- [Feat] 저작권 콘텐츠(노래 가사)는 is_private = true — es_allowed_users 에 등록된 구글 계정으로 로그인했을 때만 RLS 가 내려준다. 등록되지 않은 채 노래를 누르면 ‘🔒 등록된 구글 계정만 볼 수 있는 콘텐츠예요. ⚙️ 설정에서 구글 로그인해 주세요.’ 안내와 ⚙️ 설정 바로가기가 뜬다 (TutorialTab mode-lock · App songLocked)
- [Feat] 공개 콘텐츠는 localStorage(es_content_cache_v1) 에 캐시 — 둘째 진입부터 바로 뜨고, 노래처럼 비공개인 행은 기기에 남기지 않는다 (로그아웃하면 화면에서도 사라진다)
- [Feat] 표가 아직 없거나(SQL 실행 전) 네트워크가 막히면 빈 화면 대신 ContentNotice 안내 — 무엇을 실행해야 하는지와 ‘다시 불러오기’·‘⚙️ 설정 열기’를 보여 준다
- [Feat] 단어·패턴 문제와 말풍선 해설의 보기·사전도 콘텐츠가 도착한 뒤에 만든다 (lib/quiz.ts ensurePools · lib/line-note.ts ensureWordList · lib/items.ts refreshItems)
- [Infra] supabase/content_schema.sql — es_content_items · es_allowed_users 표, 공개/비공개 RLS, 등록 확인 함수 es_is_allowed(), 천승현 님 계정 시드. scripts/build-seed-sql.mjs 가 content/ 원본에서 seed_content_1~3.sql(공개 53행)과 seed_content_private.sql(노래 1행)을 만든다
- [UI] 개념 화면 맨 아래 ‘중요 표현·문법’ 카드 제거 — 설명은 말풍선을 눌렀을 때 그 안에서만(한글 해석 + 배울 점) 보인다
- [UI] 말풍선을 눌렀을 때 글자를 키웠다 — 한글 해석 15px, 학습 포인트는 파란색(#1B64DA) 13.5px · line-height 1.6 으로 모바일 390px 에서도 또렷하게
- [Infra] 피클 미니앱 — 페이지 1.7MB → 300KB. 페이지에 담아 두던 데이터를 빼고 app.py 의 GET api/content 가 Supabase 공개 행을 150KB 조각으로 나눠 내려 주며, 페이지는 기기에 캐시(eng_mini_content_v1)한다. 노래는 잠금 안내 + 웹 링크
- [Infra] vite 빌드 — 앱 코드·react·supabase 청크를 나눠 첫 화면 JS 를 가볍게 (index 1,007KB → 앱 162KB · react 142KB · supabase 212KB)
- [Test] scripts/dom-run.cjs 279항목 — 콘텐츠 행 주입, 노래 잠금 안내·설정 이동, 등록 상태에서 노래 열림, 하단 중요 표현 카드 미노출
- [Test] tools/mini-english-dom-run.cjs 192항목 — api/content 목업, 페이지에 가사 없음, 노래 잠금 안내, 말풍선 해설 = 파란 설명
- [Docs] README · 앱 소개 · 학습 방법 · 기록과 개인정보에 콘텐츠 DB·등록 계정·SQL 실행 순서를 반영
- [Infra] 버전 v3.0.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v2.10.0 — 2026-12-15

**🎵 노래 모드(Bohemian Rhapsody) · 말풍선 해설 · 화면 정리**

- [Feat] 🎵 노래 모드를 정식 모드로 — Queen 「Bohemian Rhapsody」(1975, A Night at the Opera). Ballad Intro → Mama Verse → Guitar Solo / Farewell → Operatic Section → Hard Rock → Outro 여섯 구간 머리말과 함께 한 줄씩 (data/tutorial-song.ts · 미니앱 MINI.SONG_LESSONS)
- [Feat] 가사는 저작권이 있어 전문을 싣지 않고, 구간마다 학습할 구절만 짧게 인용 — 인용한 줄마다 한국어 해석과 직접 쓴 학습 포인트
- [Feat] 노래 연습 — 가사 속 핵심 표현 객관식 4문항(정답 위치는 매번 섞임) · 실전 — 배운 표현으로 자기 경험을 말하는 주관식 1문항
- [Feat] 개념 화면 — 말풍선을 누르면 한글 해석과 함께 ‘배울 수 있는 포인트’가 그 말풍선 안에 펼쳐지고, 다시 누르면 접힘. 모든 모드·모든 대사(2,958개)에 최소 한 줄 (lib/line-note.ts — 손글 note → 패턴 45 → 회화 덩어리 → 단어 72 → 말투 → 문법 → 핵심 어구 순서로 자동 생성, 노래 18줄은 전부 손글)
- [UI] 대화 목록을 상자 안에서 스크롤(max-height: min(52vh, 420px), 얇은 스크롤바) — 화면을 밀어내지 않는다. 노래 모드는 처음부터 전체 가사를 스크롤로 보여 주고 Prev/Next도 그대로
- [UI] 개념 상단 ‘한’ 버튼 제거 — 상황 설명·제목(왼쪽)과 ▶⏹ 전체 듣기 · 🔄 다른 대화(오른쪽)를 한 줄에 (TutorialTab 의 scene-top · 미니앱 tutStepThreeHtml)
- [UI] 튜토리얼 단계 버튼 — ← 이전 단계 | 다음 단계 → 를 한 줄 반반(50:50)으로, 화면 아래에 붙어 늘 보이게(position: sticky). 1단계의 이전·마지막 단계의 다음은 비활성
- [UI] 연습 화면 — 문제 목록도 상자 안에서 스크롤(turn-quiz-wrap.is-scroll)하고 하단 단계 버튼은 그대로 보인다. 연습 상단의 🔄 바꾸기 버튼 제거
- [UI] 실전(PracticeStage) — 🔄 바꾸기 · ‘실전 · 응용 질문’ 배지 · ‘한’ 버튼을 없애고, 영어 질문을 누르면 그 아래에 한글 해석이 넉넉한 간격(12px)으로 펼쳐진다(다시 누르면 접힘 · role=button · aria-expanded)
- [UI] 모든 화면 맨 위의 중복 메뉴 이름 제목(h1) 제거 — 머리는 앱 이름과 연속일수만 남겨 모바일 세로 공간을 넓혔다(화면 이름은 스크린리더용 sr-only h1 으로 유지)
- [UI] 실전 모드(ExamTab)의 모드 선택은 3개 그대로 — 노래는 튜토리얼 학습 화면에만
- [Docs] 앱 소개·학습 방법에 노래 모드와 말풍선 해설 안내를 반영 (data/info.ts · README.md · 미니앱 INFO_DOCS)
- [Test] scripts/validate-data.cjs — 노래 레슨 1개·구간 6개·손글 18줄·자동 생성 학습 포인트 2,940개, 준비 중 메뉴 3개(영화·애니메이션·동화)
- [Test] scripts/dom-run.cjs 268항목 — 노래 모드 5단계·전체 가사 스크롤·구간 머리말·말풍선 해설·단계 버튼 반반·연습 스크롤·실전 배지/바꾸기/한 제거·질문 탭 해석
- [Test] tools/mini-english-dom-run.cjs — 미니앱에서 같은 동작
- [Infra] 버전 v2.10.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts · public/changelog.json · CHANGELOG.md) 동기화

## v2.9.3 — 2026-12-15

**튜토리얼 모드 선택 — 7개 모드를 한 목록으로**

- [UI] ‘다른 방법으로도 배워요’ 제목과 점선 구분선을 없애고, 준비 중 4개(🎬 영화 · 🎵 노래 · 🎨 애니메이션 · 📖 동화)를 기존 3개 모드와 같은 그리드에 이어 붙였다 — ‘준비 중’ 배지와 점선 테두리로만 구분 (TutorialTab · 미니앱 tutStepOneHtml)
- [UI] 준비 중 메뉴 이름을 ‘영화로 배우기’ → ‘영화’ 처럼 짧게 바꿨다 (data/tutorial.ts 의 TUTORIAL_SOON_MODES · 미니앱 MINI.TUTORIAL_SOON_MODES)
- [UI] 7개 카드가 같은 목록이라 카드마다의 설명 길이에 맞춰 줄 간격을 맞추었다 — 준비 중 카드는 이름이 짧아져 한 줄로 들어간다
- [Fix] 준비 중 카드를 눌러도 다음 단계로 넘어가지 않는다 — 누른 카드만 파랗게 잡히고 목록 아래에 “콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.” 안내만 (role="status" · aria-live)
- [UI] 실전 모드(ExamTab)의 모드 선택은 그대로 3개 — 준비 중 메뉴는 튜토리얼 학습 화면에만
- [Docs] 학습 방법 안내의 메뉴 이름·설명을 통합 목록에 맞게 고쳤다 (data/info.ts · 미니앱 INFO_DOCS)
- [Test] scripts/dom-run.cjs — 모드 카드 7개가 한 목록인지, 구분 제목이 없는지, 새 이름·아이콘·배지·클릭해도 1단계 유지·안내 문구·실전 모드에는 없음
- [Test] tools/mini-english-dom-run.cjs — 미니앱에서 같은 동작
- [Test] scripts/validate-data.cjs — 준비 중 메뉴 4개 이름(영화·노래·애니메이션·동화)과 안내 문구
- [Infra] 버전 v2.9.3 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts·changelog.json·CHANGELOG.md) 동기화

## v2.9.2 — 2026-12-15

**튜토리얼 모드에 영화·노래·애니메이션·동화 메뉴 (준비 중)**

- [Feat] 튜토리얼 학습 1단계(모드 선택) 아래에 ‘다른 방법으로도 배워요’ 메뉴 4개 — 🎬 영화로 배우기 · 🎵 노래로 배우기 · 🎨 애니메이션으로 배우기 · 📖 동화로 배우기 (data/tutorial.ts 의 TUTORIAL_SOON_MODES · TUTORIAL_SOON_NOTE)
- [UI] 카드마다 ‘준비 중’ 배지와 점선 테두리 — 아직 열리지 않은 메뉴임을 한눈에 알리고, 누르면 고른 카드만 파랗게 잡히며 그 아래에 “콘텐츠를 준비 중이에요. 곧 추가될 예정입니다.” 안내가 뜬다 (role="status" · aria-live)
- [Fix] 준비 중 메뉴를 눌러도 다음 단계로 넘어가지 않는다 — 모드는 비어 있고 ‘다음 단계’ 단추도 잠긴 채, 기존 3개 모드(관광여행 · 느낌·경험 · OPIC)의 5단계 흐름은 그대로
- [UI] 실전 모드의 모드 선택에는 넣지 않음 — 튜토리얼 학습 화면에만 4개 메뉴 (ExamTab 은 모드 카드 3개 그대로)
- [Docs] 학습 방법 안내에 영화·노래·애니메이션·동화 메뉴가 준비 중임을 한 줄 추가 (data/info.ts guide · 미니앱 INFO_DOCS)
- [Test] scripts/dom-run.cjs 219항목 — 준비 중 메뉴 4개·이름·아이콘·배지·클릭해도 1단계 유지·안내 문구·누른 카드만 표시·실전 모드에는 없음
- [Test] tools/mini-english-dom-run.cjs 169항목 — 미니앱에서 같은 동작
- [Test] scripts/validate-data.cjs — 준비 중 메뉴 4개와 안내 문구, 실제 모드 id 와 겹치지 않음
- [Infra] 버전 v2.9.2 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts·changelog.json·CHANGELOG.md) 동기화

## v2.9.1 — 2026-12-15

**개념 말풍선 탭 한글 번역 · 앱 아이콘/파비콘**

- [Feat] 개념 화면 말풍선 번역 — 대화 말풍선을 누르면 그 말풍선 안에 그 대사만 한국어(line.ko)가 펼쳐지고, 다시 누르면 접힘 (TutorialTab 의 lineKo 상태 · 미니앱 state.tutLineKo)
- [Feat] 전체 ‘한’ 과 공존 — 전체 ‘한’ 을 켜면 모든 말풍선이 한국어, 끄면 모두 숨김. 전체 ‘한’ 을 누르거나 대화를 넘기면(Prev·Next·▶ 전체 듣기·🔄 다른 대화·레슨·카테고리 변경) 말풍선별로 눌러 둔 상태는 초기화
- [UI] 말풍선 오른쪽 아래 작은 ‘한’ 표시 — 누를 수 있는 곳임을 알리고, 열리면 파랗게 채워짐. 말풍선은 role="button"·tabIndex·aria-expanded 로 Enter·Space 에서도 열리고, 🔊 듣기 단추는 stopPropagation 으로 번역 토글과 겹치지 않음
- [Feat] 앱 아이콘·파비콘 — 토스 블루 그라데이션(#3182F6→#1B5FD6) 위 흰 말풍선 + ‘EN’. apple-touch-icon(180)·icon-192·icon-512·favicon-32/16 PNG 와 favicon.svg, manifest.webmanifest
- [UI] index.html — icon·apple-touch-icon·manifest 링크를 모두 ‘./’ 상대 경로로 두어 GitHub Pages /english-speaking/ 하위에서도 깨지지 않게. apple-mobile-web-app-capable·title·theme-color 메타 추가
- [Infra] scripts/make-icons.py — 아이콘을 언제든 다시 만들 수 있는 PNG 생성 스크립트(2048 로 그린 뒤 LANCZOS 로 축소)
- [Test] scripts/dom-run.cjs 208항목 — 말풍선 클릭/재클릭·다른 말풍선 따로 열기·전체 ‘한’ 과 공존·🔊 겹침 없음·Prev/Next 초기화
- [Test] tools/mini-english-dom-run.cjs 158항목 — 미니앱에서 같은 동작
- [Infra] 버전 v2.9.1 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts·changelog.json·CHANGELOG.md) 동기화

## v2.9.0 — 2026-12-15

**대시보드 첫 화면 · 사이드 메뉴 여섯 칸 · 학습 방법 리뉴얼**

- [Feat] 🏠 대시보드 첫 화면 — 앱을 열면 대시보드(DashboardTab)가 먼저 뜨고, 사이드 메뉴 맨 위에 🏠 대시보드를 둠. 기본 활성 탭이 dashboard
- [Feat] 오늘의 현황 & 연속 학습일 — 오늘 맞힌 단어·문장 패턴 문제와 오늘 남긴 튜토리얼 답변·실전 기록을 합쳐 큰 숫자로, 🔥 연속 학습일 배지와 함께
- [Feat] 장기기억 복습 알림 — 이미 맞혔지만 오늘 다시 보지 않은 단어·패턴 문제 수와 가장 오래된 날짜를 보여 주고, ‘표현 복습 바로 시작 →’을 누르면 복습 화면으로
- [Feat] 빠른 시작 4종 — 🎓 튜토리얼 학습 · 📖 단어 퀴즈 · 🧩 문장 패턴 · 🎤 실전 모드로 바로 이동
- [Feat] 전체 진도 & 상대방 현황 — 맞힌 단어(/72)·문장 패턴(/45) 진행 막대와 문장 마스터 수, 구글 로그인 상태면 공유 사용자 1~2명의 최근 학습 한 줄(누르면 기록 → 👥 다른 사람 기록), 비로그인은 ⚙️ 설정 로그인 안내
- [Feat] 대시보드 숫자 함수 — 오늘 현황·복습 대기·전체 진도를 한 번에 세는 dashboardSummary (웹 lib/dashboard.ts, 미니앱 index.html). 단어·패턴은 문제가 아니라 단어·패턴 하나로 묶어 셈
- [UI] 사이드 메뉴를 여섯 칸으로 재정리 — ① 대시보드 ② 학습 ③ 실전 ④ 복습 ⑤ 기록 ⑥ 설정
- [UI] 기록 화면 — 대시보드의 상대방 현황을 누르면 👥 다른 사람 기록 세그먼트로 바로 열림(StatsTab initialSegment)
- [UI] 대시보드 스타일 — 토스 모던 톤 파란 그라데이션 카드 · 2×2 빠른 시작 · 진행 막대, 390px 폭에서 한 화면에 들어오게
- [Fix] 미니앱 표현 복습 — 복습 화면을 먼저 열어 둔 채 단어를 맞혀도 복습 줄이 새로 짜이게(맞힌 문제 수를 복습 줄 키에 넣음)
- [Docs] 학습 방법(앱 안내) 전면 리뉴얼 — 🏠 대시보드 → 🎓 튜토리얼 5단계 → 📖 단어 & 🧩 문장 패턴 → 🎤 실전 모드 3단계 → 🔁 표현 복습 → 📊 기록 & ⚙️ 설정 순서로 다시 쓰고, 없어진 🐢 0.8x·예전 실전 트랙 안내를 정리(src/data/info.ts 의 guide, 미니앱 INFO_DOCS)
- [Docs] 앱 소개 — 대시보드 첫 화면·실전 모드 3단계·OPIc 유형 6 × 상황 6을 지금 구조에 맞게 고침
- [Test] scripts/dom-run.cjs 196항목 — 대시보드 진입·오늘 숫자·복습 알림·빠른 시작·진도 막대·상대방 현황과 바로가기·학습 방법 문구
- [Test] tools/mini-english-dom-run.cjs 146항목 — 미니앱 대시보드 첫 화면·빠른 시작·복습 알림·진도·학습 방법
- [Infra] 버전 v2.9.0 — version.ts · package.json · 미니앱 APP_VERSION 과 변경이력(앱 안 changelog.ts·changelog.json·CHANGELOG.md) 동기화

## v2.8.0 — 2026-12-15

**튜토리얼 10세트 확장 · 설정 메뉴 · 실전 모드 3단계**

- [Feat] 튜토리얼 대화를 레슨마다 10세트로 — 관광여행 10상황(100세트) · 느낌·경험 3흐름(30세트) · OPIC 36조합(360세트), 합계 490세트. 세트마다 다른 에피소드 대화 6대사(영/한) · 중요 표현 3~4개 · 연습 3문항 · 실전 질문을 새로 씀 (tutorial-tour-more · tutorial-feel-more · tutorial-opic-more)
- [Feat] OPIC은 상황 대화 10세트 × 유형 흐름 10개로 조합 — 어떤 유형 × 상황을 골라도 10세트가 서로 다른 대화·연습·실전 질문을 갖는다 (opicLessons 가 상황 목록과 유형 흐름을 짝지어 세트를 만든다)
- [Feat] ⚙️ 설정 화면(SettingsTab) — 사이드 메뉴 5번째 칸. 구글 로그인/로그아웃·지금 로그인한 계정·내 기록 공유 스위치·앱 버전을 한곳에 모음. 서랍 맨 위 계정 칸(AccountBox)은 설정 안으로 들어감
- [Feat] 실전 모드도 모드 → 카테고리 → 실전 3단계 — 관광여행/느낌·경험/OPIC 모드를 고르고 카테고리를 고르면 그 레슨의 실전 질문으로 답한다. 기록 → 실전 기록·별표·3단 피드백은 그대로
- [Refactor] 실전 단계 공통 컴포넌트(PracticeStage) — 튜토리얼 실전과 실전 모드가 같은 부품을 쓴다. 위 한 줄에 🔄·한·🔊 아이콘, 그 아래 영어 질문, 답변, 제출, 🌐 한→영 도우미 순서
- [UI] 개념 화면 — 장면 그림을 별도 박스가 아니라 카드 배경(투명도 14%)으로 깔고, 제목 아래 상황 설명 문구를 없애 위를 컴팩트하게
- [UI] 연습 화면 — ‘연습 · 객관식’ 배지와 ‘0/3 응답 · 정답 0’ 카운트를 없애고 오른쪽에 🔄 아이콘만
- [UI] 모든 화면의 바꾸기 단추를 아이콘으로 — 개념(한 · ▶/⏹ · 🔄) · 연습(🔄) · 실전(🔄 · 한 · 🔊)이 한 줄에 모이고 aria-label·title 로 뜻을 남김
- [UI] 🌐 한→영 표현 도우미를 답변 입력·제출 단추 아래로 옮겨 질문과 답변이 위에 붙게
- [UI] 모드 화면(튜토리얼·실전 모드)에서 제목 아래 부가 설명을 없애 모드 카드가 바로 나오게
- [Test] scripts/validate-data.cjs — 모든 49레슨 10세트 · 같은 레슨 안 첫 대사/실전 질문 중복 없음 · 대화 6대사 · 설명 3개 이상 · 보기 4개 검증. scripts/dom-run.cjs 167항목
- [Docs] README·앱 안내·변경이력 — 10세트 구조, 설정 화면, 실전 모드 3단계, 개념 배경 그림 반영

## v2.7.0 — 2026-12-15

**구글 로그인 · 계정별 진도 · 다른 사람 기록**

- [Feat] 구글 로그인 — 사이드 서랍 맨 위 계정 칸(AccountBox): 로그인 전 ‘Google로 로그인’ 단추, 로그인 후 프로필 사진·이름·이메일·로그아웃. lib/supabase.ts 가 commonDB(리치봉봉과 같은 Supabase 프로젝트)에 붙고 세션은 es_auth_v1 에 남음
- [Feat] 계정별 진도 저장 — lib/storage.ts 가 로그인한 사람의 저장 공간을 u_<uuid>_ 접두어로 나눠 쓰고(비로그인은 예전 그대로), exportProgress·applyProgress 로 계정과 한 벌씩 주고받음. 처음 로그인하면 이 기기에 쌓인 기록을 그 계정으로 한 번 옮김
- [Feat] lib/cloud.ts — es_user_progress upsert(기록이 바뀌면 0.7초 모아서, 페이지를 닫을 때 남은 것까지), 로그인·로그아웃·공유 토글·다른 사람 목록. 시험에서는 같은 약속을 지키는 가짜 백엔드를 끼울 수 있게 분리
- [Feat] 기록 → 👥 다른 사람 기록(OthersTab) — 공유를 켠 사람의 이름·이메일·단어/패턴/튜토리얼/실전 수·최근 학습일·연속일을 보여 주고, 누르면 레벨·요약과 최근 튜토리얼·실전 답변까지 펼침. 로그인 전에는 안내와 로그인 단추
- [Feat] 내 기록 공유 스위치 — 기록 → 요약 맨 위에서 share_enabled 를 켜고 끔(끄면 아무도 내 요약을 볼 수 없음). 기록 세그먼트가 4개가 되어 seg-row.is-scroll 로 옆으로 밀림
- [Feat] 느낌·경험 말하기도 카테고리 단계 — 감정 흐름 · 아쉬움 · 주제 전환 3가지 중 하나를 고르고 개념으로. 스텝퍼 생략 표시를 없애고 세 모드 모두 모드 → 카테고리 → 개념 → 연습 → 실전
- [UI] 🔄 다른 대화로 바꾸기 — 순서대로가 아니라 지금 세트를 뺀 나머지 중에서 무작위로. 전체 대화 개수(n / 3) 표시는 없애고 단추만 남김
- [UI] 실전 5단계 위 여백 축소 — course-card.is-exam 으로 카드 위 패딩·머리·질문 도구·질문 사이 간격을 줄여 단추와 질문을 위로 붙임
- [Infra] supabase/english_speaking.sql — es_user_progress 표(progress jsonb·stats jsonb·share_enabled) + RLS(본인 CRUD, 로그인 사용자는 share_enabled 행 SELECT) + updated_at 트리거
- [Test] scripts/dom-run.cjs 148항목 — 가짜 계정 서버로 로그인/로그아웃·계정별 저장 공간·이 기기 기록 이사·공유 토글·다른 사람 기록 목록/펼침·무작위 대화 전환(개수 숨김)·느낌 카테고리 3선택·실전 is-exam 확인. tmp/domtest.bundle.cjs 에 cloudApi·storageApi 통로 추가
- [Docs] README·앱 소개·기록과 개인정보 — 구글 로그인으로 무엇이 어디에 저장되고 누가 볼 수 있는지, Supabase SQL 실행·Redirect URL 설정 절차

## v2.6.1 — 2026-12-15

**튜토리얼 대화 3세트 · 카카오톡형 말풍선 · 전체 듣기**

- [Feat] 레슨마다 대화 3세트 — 관광여행 10상황(30세트) · 느낌·경험 3레슨(9세트) · OPIC 36조합(108세트), 모두 다른 대화·중요 표현·연습 3문항·실전 질문을 새로 씀 (tutorial-tour-variants · tutorial-feel-variants · tutorial-opic-variants)
- [Feat] TutorialTab 다른 대화로 바꾸기 — 개념 화면의 🔄 버튼과 대화 n / 3 표시, 누르면 개념(대화·중요 표현)·연습(3문항)·실전(응용 질문)이 한 묶음으로 바뀌고 대화 진행·고른 답은 처음으로
- [Feat] TutorialTab 전체 듣기 — ▶ 를 누르면 대사 하나가 끝날 때 다음 대사로 자동 진행(speechSynthesis onend + 문장 길이 안전 타이머), ⏹ 정지·Prev/Next·다른 대화·화면 이동에서 즉시 멈춤, lib/tts.ts 에 onEnd·stopSpeak 추가
- [UI] 개념 대화를 카카오톡형 말풍선으로 — 상대는 왼쪽 회색, 나는 오른쪽 파란 말풍선(흰 글자), 이름은 태그·배지 없이 말풍선 위 한 줄, 새 대사는 살짝 떠오르며 나타남
- [Fix] 개념 화면에서 역할명이 칩과 말풍선 배지로 두 번 보이던 중복 제거 — 역할 태그(role-row·role-chip)를 없애고 이름 한 번만
- [UI] 스텝퍼 5단계가 360~390px 폭에서도 한 줄 — 칸을 minmax(0,1fr) 로 두고 글자·번호 크기를 clamp 로 줄여 줄바꿈이 생기지 않게
- [UI] 튜토리얼 실전 화면의 답변 기록 목록 제거 — 답변 입력·제출·AI 검토 링크만 남기고, 저장한 답변은 사이드 메뉴 기록 → 튜토리얼 답변에서 보고 지움
- [UI] 사이드 메뉴·화면 제목 내 기록 → 기록 (SidePanel · Header · StatsTab 안내 문구 · README)
- [UI] 실전 질문 카드 — 질문 위 오른쪽 빈 자리에 작은 아이콘 두 개(한 = 질문 한국어 보기 토글, 🔊 = 질문 듣기, aria-label·툴팁 포함), 질문 텍스트는 전체 폭을 쓰고 천천히 듣기(0.8x)는 제거
- [Feat] 실전 답변 도우미 — 🌐 한→영 단어·표현 도우미(TranslateHelper): 한국어로 적고 번역하기를 누르면 영어 결과 + 🔊 듣기 + + 내 답변에 넣기, 브라우저에서 구글 번역이 막히면 구글 번역 페이지를 새 탭으로 여는 길로 폴백
- [Test] scripts/validate-data.cjs — 레슨마다 3세트·세트별 대화 6대사·설명 3개 이상·연습 3문항·실전 질문·역할명 검사, scripts/dom-run.cjs — 세트 전환(개념·연습·실전 연동)·전체 듣기 자동 진행·정지·중복 태그 제거·기록 메뉴 이름·한→영 도우미 번역/폴백·질문 아이콘 도구 검사(118항목)
- [Docs] README·앱 소개(안내 팝업)에 카카오톡형 대화·다른 대화로 바꾸기·전체 듣기·기록 메뉴 이름 반영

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

**학습 메뉴 정리 — 기습 질문·새 문제 만들기 제거**

- [Refactor] AppView 에서 lesson 제거 — 사이드 서랍 ① 학습은 4단계 학습(CourseTab) 하나로 정리, 첫 화면도 4단계 학습
- [Refactor] LessonTab·AnswerPane·ModelPane·Puzzle·JumpPanel 삭제, 기습 질문 화면의 상태·이동(상황 선택·번호 이동·이전/다음·가리기·모범 답변 훈련)을 App 에서 제거
- [Refactor] 문제 생성기 제거 — data/templates.ts·lib/generator.ts·lib/text.ts 삭제, 6,041조합 생성·유형 칩·최근 조합 기억(eng_gen_recent) 중단
- [Refactor] lib/items.ts 신설 — ALL_ITEMS·typeLabel·TYPE_LABELS 만 남겨 복습장·내 기록이 그대로 쓰게 함, 복습장은 새로 만든 문제 합치기를 그만두고 300문장만 다룸
- [UI] Header — 기습 질문 화면에만 있던 🎲 랜덤 단추 제거, 화면 제목 목록에서 기습 질문 제거
- [UI] ExamTab — 복습장에서 가져온 문장을 그대로 띄우는 자리(custom)와, 제출 뒤 ★ 복습장에 담기 단추 추가(별표를 남기던 화면이 사라져 옮겨 옴)
- [Fix] 복습장 연습하기 — 기습 질문 화면 대신 실전 모드에 그 문장을 띄워 답하고 채점받게 연결(모든 300문장, OPIc 50문장 포함)
- [Fix] 실전 모드 다른 질문·다음 질문이 학습 화면의 상황(currentCat)을 보던 것을 실전 트랙의 상황(examCat)으로 바로잡음
- [Docs] 앱 소개·학습 방법·README 를 4단계 학습 · 실전 모드 · 복습장 흐름으로 고침
- [Infra] 이전에 만들었던 생성 문제 저장 키(eng_gen_saved·eng_gen_recent)는 더 읽지 않음 — 학습 기록 초기화에서 함께 지움

## v2.5.0 — 2026-12-14

**트랙 분리 — 일상·여행 / OPIc 시험 대비**

- [Feat] src/data/opic.ts — OPIc 실제 출제 유형 7묶음(자기소개·주거/동네·여가/루틴·과거 경험·비교/변화·롤플레이·돌발) × 3문항, IH 수준 모범 답변·패턴
- [Feat] 학습 모드 1단계 트랙 선택 — 일상·여행(관광·식당·쇼핑·취미·선호도) / OPIc 시험(자기소개·주거·여가·경험·롤플레이 상황 코스 + 묘사 현재진행·비교/변화 문법)
- [Feat] 실전 모드 트랙 칩 — 일상·여행은 5개 상황, OPIc 시험은 7개 유형 묶음에서 출제하고 채점·실전 기록·약점 분석은 그대로 공유
- [UI] 트랙 카드(학습) · 트랙 칩(실전) 스타일 추가, 화면 제목·흐름은 기존 그대로
- [Docs] README · 앱 소개 · 학습 방법에 트랙 구분 안내

## v2.4.0 — 2026-12-14

**실전 입력 도우미 — 음성 입력 · 제한 시간 · 약점 모아보기**

- [Feat] ExamTab 음성 입력 — SpeechRecognition 이 있는 브라우저(사파리 등)에서 🎙 말해서 적기, 인식 중인 문장을 답변칸에 바로 반영, 미지원(피클 미니앱 웹뷰)에서는 짧은 안내만
- [Feat] 제한 시간 타이머 — ⏱ 타이머 끔 → 45초 → 60초 순환, 문항이 바뀌면 새로 시작, 0초에 한 번만 알리고 제출은 그대로 가능
- [Feat] lib/exam.ts 약점 태그 — 시제·관사·철자·형식·단문·구체성·질문 의도·핵심 표현을 feedback.tags 로 남기고 weaknessSummary 로 집계
- [Feat] StatsTab 자주 틀리는 약점 카드 — 실전 기록 전체에서 상위 4개, 누르면 학습 모드의 해당 코스 2단계나 실전 모드로 이동
- [UI] ② 아쉬운 점 순서 — 질문 의도·유형 시제를 앞세우고 문법 지적은 두 개까지
- [Fix] 고친 문장은 실제로 달라졌을 때만 보여 주고, 대문자·철자만 반영된 경우 문구를 구분
- [Docs] 앱 소개·학습 방법에 음성 입력·타이머·약점 안내 추가

## v2.3.0 — 2026-12-14

**학습 모드 4단계 — 상황·문법 → 대화·개념 → 연습 → 실전**

- [Feat] CourseTab 학습 모드 — 4단계 스텝퍼(모드·개념·연습·실전)와 다음 단계 이동, 한 화면에는 한 단계만 보여 집중
- [Feat] 1단계 모드 선택 — 상황 모드 5가지(관광·식당·쇼핑·취미·선호도) / 문법 모드 5가지(현재·과거·미래·현재완료·가정법)
- [Feat] 2단계 제시 — 상황은 A/B 대화 4줄과 해석·줄별 🔊 / 문법은 핵심 설명·형태·예문 3개와 해석·🔊
- [Feat] 3단계 연습 — 방금 본 문장의 단어 블록 퍼즐(다시 섞기·문장 듣기) + 핵심 표현 카드
- [Feat] 4단계 실전 — 같은 구조의 응용 질문에 주관식 답변 → gradeAnswer로 ① 잘한 점 ② 아쉬운 점 ③ 보완점 + 모범 답안 비교
- [UI] SidePanel ① 학습에 4단계 학습 추가, 화면 제목 학습 모드
- [Docs] src/data/course.ts 신설(상황 5·문법 5), 앱 소개·학습 방법에 4단계 안내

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
