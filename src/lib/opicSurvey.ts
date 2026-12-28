import { loadStoredOpicSurvey, saveStoredOpicSurvey } from './storage';

/**
 * OPIc 배경 설문 + 난이도 선택 (v3.6.10, 실제 시험 구성으로 v3.6.14)
 * Part 1 직업 · Part 2 학생/수강 · Part 3 거주 · Part 4 여가(2+)·취미(1+)·운동(1+)·휴가/출장(1+), Part 4 총 12개 이상.
 * 난이도는 자가 평가 1~6단계. 답은 기기에 저장하고, 로그인하면 서버에도 함께 저장한다 (v3.6.17).
 */

export interface OpicSurveyOption {
  id: string;
  label: string;
  labelEn: string;
  /** 이 답과 맞는 OPIC 상황 id */
  sits: string[];
  /** 질문 문장에서 찾을 영어 낱말 */
  keywords: string[];
}

export interface OpicSurveyQuestion {
  id: string;
  part: number;
  title: string;
  titleEn: string;
  multi: boolean;
  min: number;
  options: OpicSurveyOption[];
}

export const OPIC_SURVEY_QUESTIONS: OpicSurveyQuestion[] = [
  {
    id: "work",
    part: 1,
    multi: false,
    min: 1,
    title: "현재 귀하는 어느 분야에 종사하고 계십니까?",
    titleEn: "What best describes your field of work?",
    options: [
      {
        id: "business",
        label: "사업/회사",
        labelEn: "Business / Company",
        sits: [
          "tech"
        ],
        keywords: [
          "work",
          "office",
          "company",
          "job"
        ]
      },
      {
        id: "home-business",
        label: "재택근무/재택 사업",
        labelEn: "Working from home / Home business",
        sits: [
          "tech",
          "home"
        ],
        keywords: [
          "work",
          "home",
          "computer"
        ]
      },
      {
        id: "teacher",
        label: "교사/교육자",
        labelEn: "Teacher / Educator",
        sits: [
          "tech"
        ],
        keywords: [
          "school",
          "teach",
          "student",
          "class"
        ]
      },
      {
        id: "no-work",
        label: "일 경험 없음",
        labelEn: "No work experience",
        sits: [
          "leisure"
        ],
        keywords: [
          "free time",
          "weekend"
        ]
      }
    ]
  },
  {
    id: "student",
    part: 2,
    multi: false,
    min: 1,
    title: "현재 당신은 학생입니까?",
    titleEn: "Are you currently a student?",
    options: [
      {
        id: "yes",
        label: "예",
        labelEn: "Yes",
        sits: [
          "tech"
        ],
        keywords: [
          "school",
          "class",
          "study",
          "student"
        ]
      },
      {
        id: "no",
        label: "아니요",
        labelEn: "No",
        sits: [
          "leisure"
        ],
        keywords: [
          "free time",
          "weekend"
        ]
      }
    ]
  },
  {
    id: "course",
    part: 2,
    multi: false,
    min: 1,
    title: "최근 어떤 강의를 수강했습니까?",
    titleEn: "What kind of classes have you taken recently?",
    options: [
      {
        id: "degree",
        label: "학위 과정 수업",
        labelEn: "Degree program classes",
        sits: [
          "tech"
        ],
        keywords: [
          "class",
          "study",
          "school",
          "lecture"
        ]
      },
      {
        id: "lifelong",
        label: "전문 기술 향상을 위한 평생 학습",
        labelEn: "Lifelong learning to improve professional skills",
        sits: [
          "tech"
        ],
        keywords: [
          "class",
          "learn",
          "skill"
        ]
      },
      {
        id: "language",
        label: "어학 수업",
        labelEn: "Language classes",
        sits: [
          "tech"
        ],
        keywords: [
          "language",
          "class",
          "study",
          "english"
        ]
      },
      {
        id: "over5",
        label: "수강 후 5년 이상 지남",
        labelEn: "More than 5 years have passed since I took a class",
        sits: [
          "leisure"
        ],
        keywords: [
          "free time",
          "weekend"
        ]
      }
    ]
  },
  {
    id: "living",
    part: 3,
    multi: false,
    min: 1,
    title: "현재 귀하는 어디에 살고 계십니까?",
    titleEn: "Where do you currently live?",
    options: [
      {
        id: "alone",
        label: "개인주택이나 아파트에 홀로 거주",
        labelEn: "I live alone in a house or apartment",
        sits: [
          "home"
        ],
        keywords: [
          "apartment",
          "house",
          "home",
          "live alone",
          "room"
        ]
      },
      {
        id: "roommate",
        label: "친구나 룸메이트와 함께 주택이나 아파트에 거주",
        labelEn: "I live with friends or roommates in a house or apartment",
        sits: [
          "home"
        ],
        keywords: [
          "roommate",
          "apartment",
          "house",
          "room"
        ]
      },
      {
        id: "family",
        label: "가족(배우자/자녀/기타 가족 일원)과 함께 주택이나 아파트에 거주",
        labelEn: "I live with family (spouse/children/other family members) in a house or apartment",
        sits: [
          "home"
        ],
        keywords: [
          "family",
          "house",
          "home",
          "neighborhood"
        ]
      },
      {
        id: "dorm",
        label: "학교 기숙사",
        labelEn: "I live in a school dormitory",
        sits: [
          "home"
        ],
        keywords: [
          "dorm",
          "room",
          "campus"
        ]
      },
      {
        id: "barracks",
        label: "군대 막사",
        labelEn: "I live in military barracks",
        sits: [
          "home"
        ],
        keywords: [
          "room",
          "live"
        ]
      }
    ]
  },
  {
    id: "leisure",
    part: 4,
    multi: true,
    min: 2,
    title: "귀하는 여가 활동으로 주로 무엇을 하십니까? (두 개 이상 선택)",
    titleEn: "What do you usually do in your leisure time? (Select two or more)",
    options: [
      {
        id: "movie",
        label: "영화보기",
        labelEn: "Watching movies",
        sits: [
          "leisure"
        ],
        keywords: [
          "movie",
          "film",
          "theater"
        ]
      },
      {
        id: "club",
        label: "클럽/나이트클럽 가기",
        labelEn: "Going to clubs / nightclubs",
        sits: [
          "leisure"
        ],
        keywords: [
          "club",
          "music",
          "dance"
        ]
      },
      {
        id: "museum",
        label: "박물관 가기",
        labelEn: "Going to museums",
        sits: [
          "leisure"
        ],
        keywords: [
          "museum",
          "exhibit"
        ]
      },
      {
        id: "park",
        label: "공원 가기",
        labelEn: "Going to parks",
        sits: [
          "leisure",
          "health"
        ],
        keywords: [
          "park",
          "walk",
          "tree"
        ]
      },
      {
        id: "sports-watch",
        label: "스포츠 관람",
        labelEn: "Watching sports",
        sits: [
          "leisure",
          "health"
        ],
        keywords: [
          "sports",
          "game",
          "stadium",
          "team"
        ]
      },
      {
        id: "home-improve",
        label: "주거 개선",
        labelEn: "Home improvement",
        sits: [
          "home"
        ],
        keywords: [
          "house",
          "room",
          "repair",
          "furniture"
        ]
      },
      {
        id: "beach",
        label: "해변 가기",
        labelEn: "Going to beaches",
        sits: [
          "travel",
          "leisure"
        ],
        keywords: [
          "beach",
          "sea",
          "sand"
        ]
      },
      {
        id: "cooking-show",
        label: "요리 관련 프로그램 시청",
        labelEn: "Watching cooking shows",
        sits: [
          "cafe",
          "home"
        ],
        keywords: [
          "cook",
          "food",
          "kitchen",
          "show"
        ]
      },
      {
        id: "game",
        label: "게임하기",
        labelEn: "Playing games",
        sits: [
          "tech",
          "leisure"
        ],
        keywords: [
          "game",
          "phone",
          "computer"
        ]
      },
      {
        id: "performance",
        label: "공연 보기",
        labelEn: "Watching performances",
        sits: [
          "leisure"
        ],
        keywords: [
          "performance",
          "show",
          "theater",
          "stage"
        ]
      },
      {
        id: "sns",
        label: "SNS에 글 올리기",
        labelEn: "Posting on social media",
        sits: [
          "tech"
        ],
        keywords: [
          "phone",
          "social",
          "post",
          "internet"
        ]
      },
      {
        id: "camping",
        label: "캠핑 하기",
        labelEn: "Camping",
        sits: [
          "travel",
          "leisure"
        ],
        keywords: [
          "camp",
          "tent",
          "outdoor",
          "fire"
        ]
      },
      {
        id: "job-hunt",
        label: "구직 활동하기",
        labelEn: "Job hunting",
        sits: [
          "tech"
        ],
        keywords: [
          "job",
          "interview",
          "work"
        ]
      },
      {
        id: "bar",
        label: "술집/바에 가기",
        labelEn: "Going to bars",
        sits: [
          "cafe",
          "leisure"
        ],
        keywords: [
          "bar",
          "drink",
          "beer",
          "friend"
        ]
      },
      {
        id: "billiards",
        label: "당구 치기",
        labelEn: "Playing billiards",
        sits: [
          "leisure"
        ],
        keywords: [
          "billiards",
          "pool",
          "game"
        ]
      },
      {
        id: "texting",
        label: "친구들과 문자 대화",
        labelEn: "Texting with friends",
        sits: [
          "tech"
        ],
        keywords: [
          "phone",
          "text",
          "message",
          "friend"
        ]
      },
      {
        id: "reality",
        label: "리얼리티 쇼 시청",
        labelEn: "Watching reality shows",
        sits: [
          "leisure"
        ],
        keywords: [
          "show",
          "tv",
          "watch"
        ]
      },
      {
        id: "shopping",
        label: "쇼핑하기",
        labelEn: "Shopping",
        sits: [
          "leisure"
        ],
        keywords: [
          "shop",
          "shopping",
          "market",
          "store"
        ]
      },
      {
        id: "tv",
        label: "TV 시청 하기",
        labelEn: "Watching TV",
        sits: [
          "leisure",
          "home"
        ],
        keywords: [
          "tv",
          "show",
          "watch"
        ]
      },
      {
        id: "concert",
        label: "콘서트 보기",
        labelEn: "Going to concerts",
        sits: [
          "leisure"
        ],
        keywords: [
          "concert",
          "music",
          "singer",
          "stage"
        ]
      },
      {
        id: "chess",
        label: "체스 하기",
        labelEn: "Playing chess",
        sits: [
          "leisure"
        ],
        keywords: [
          "chess",
          "game"
        ]
      },
      {
        id: "cafe",
        label: "카페/커피전문점 가기",
        labelEn: "Going to cafes / coffee shops",
        sits: [
          "cafe"
        ],
        keywords: [
          "cafe",
          "coffee"
        ]
      },
      {
        id: "news",
        label: "뉴스를 보거나 듣기",
        labelEn: "Watching or listening to the news",
        sits: [
          "tech"
        ],
        keywords: [
          "news",
          "phone",
          "tv"
        ]
      },
      {
        id: "exam-course",
        label: "시험 대비 과정 수강",
        labelEn: "Taking test preparation courses",
        sits: [
          "tech"
        ],
        keywords: [
          "test",
          "class",
          "study",
          "exam"
        ]
      },
      {
        id: "drive",
        label: "차 드라이브 하기",
        labelEn: "Going for a drive",
        sits: [
          "travel",
          "leisure"
        ],
        keywords: [
          "drive",
          "car",
          "road"
        ]
      },
      {
        id: "volunteer",
        label: "자원봉사",
        labelEn: "Volunteering",
        sits: [
          "leisure"
        ],
        keywords: [
          "volunteer",
          "help",
          "people"
        ]
      }
    ]
  },
  {
    id: "hobby",
    part: 4,
    multi: true,
    min: 1,
    title: "귀하의 취미나 관심사는 무엇입니까? (한 개 이상 선택)",
    titleEn: "What are your hobbies or interests? (Select one or more)",
    options: [
      {
        id: "read-kids",
        label: "아이에게 책 읽어주기",
        labelEn: "Reading books to children",
        sits: [
          "home",
          "leisure"
        ],
        keywords: [
          "book",
          "read",
          "child"
        ]
      },
      {
        id: "reading",
        label: "독서",
        labelEn: "Reading",
        sits: [
          "leisure"
        ],
        keywords: [
          "book",
          "read",
          "novel"
        ]
      },
      {
        id: "writing",
        label: "글쓰기",
        labelEn: "Writing",
        sits: [
          "leisure"
        ],
        keywords: [
          "write",
          "story",
          "diary"
        ]
      },
      {
        id: "newspaper",
        label: "신문 읽기",
        labelEn: "Reading newspapers",
        sits: [
          "leisure",
          "tech"
        ],
        keywords: [
          "newspaper",
          "news",
          "read"
        ]
      },
      {
        id: "pet",
        label: "애완동물 키우기",
        labelEn: "Keeping pets",
        sits: [
          "home",
          "leisure"
        ],
        keywords: [
          "pet",
          "dog",
          "cat"
        ]
      },
      {
        id: "singing",
        label: "혼자 노래 부르거나 합창",
        labelEn: "Singing alone or in a choir",
        sits: [
          "leisure"
        ],
        keywords: [
          "sing",
          "song",
          "music",
          "karaoke"
        ]
      },
      {
        id: "stocks",
        label: "주식 투자",
        labelEn: "Investing in stocks",
        sits: [
          "tech"
        ],
        keywords: [
          "stock",
          "money",
          "invest",
          "phone"
        ]
      },
      {
        id: "instrument",
        label: "악기 연주하기",
        labelEn: "Playing musical instruments",
        sits: [
          "leisure"
        ],
        keywords: [
          "instrument",
          "music",
          "play",
          "piano",
          "guitar"
        ]
      },
      {
        id: "photo",
        label: "사진 촬영하기",
        labelEn: "Taking photos",
        sits: [
          "tech",
          "travel"
        ],
        keywords: [
          "photo",
          "camera",
          "picture"
        ]
      },
      {
        id: "cooking",
        label: "요리하기",
        labelEn: "Cooking",
        sits: [
          "cafe",
          "home"
        ],
        keywords: [
          "cook",
          "kitchen",
          "food",
          "recipe"
        ]
      },
      {
        id: "music",
        label: "음악 감상하기",
        labelEn: "Listening to music",
        sits: [
          "leisure",
          "tech"
        ],
        keywords: [
          "music",
          "song",
          "listen",
          "singer"
        ]
      },
      {
        id: "drawing",
        label: "그림 그리기",
        labelEn: "Drawing / painting",
        sits: [
          "leisure"
        ],
        keywords: [
          "draw",
          "paint",
          "picture"
        ]
      },
      {
        id: "dance",
        label: "춤추기",
        labelEn: "Dancing",
        sits: [
          "leisure",
          "health"
        ],
        keywords: [
          "dance",
          "music"
        ]
      },
      {
        id: "travel-blog",
        label: "여행 관련 잡지나 블로그 읽기",
        labelEn: "Reading travel magazines or blogs",
        sits: [
          "travel"
        ],
        keywords: [
          "travel",
          "trip",
          "blog",
          "read"
        ]
      }
    ]
  },
  {
    id: "sports",
    part: 4,
    multi: true,
    min: 1,
    title: "귀하는 주로 어떤 운동을 즐기십니까? (한 개 이상 선택)",
    titleEn: "What sports or exercise do you enjoy? (Select one or more)",
    options: [
      {
        id: "basketball",
        label: "농구",
        labelEn: "Basketball",
        sits: [
          "health"
        ],
        keywords: [
          "basketball",
          "sport",
          "team"
        ]
      },
      {
        id: "baseball",
        label: "야구/소프트볼",
        labelEn: "Baseball / Softball",
        sits: [
          "health"
        ],
        keywords: [
          "baseball",
          "sport",
          "team"
        ]
      },
      {
        id: "soccer",
        label: "축구",
        labelEn: "Soccer",
        sits: [
          "health"
        ],
        keywords: [
          "soccer",
          "sport",
          "team"
        ]
      },
      {
        id: "football",
        label: "미식축구",
        labelEn: "American football",
        sits: [
          "health"
        ],
        keywords: [
          "football",
          "sport"
        ]
      },
      {
        id: "hockey",
        label: "하키",
        labelEn: "Hockey",
        sits: [
          "health"
        ],
        keywords: [
          "hockey",
          "sport"
        ]
      },
      {
        id: "croquet",
        label: "크로켓",
        labelEn: "Croquet",
        sits: [
          "health"
        ],
        keywords: [
          "croquet",
          "sport"
        ]
      },
      {
        id: "golf",
        label: "골프",
        labelEn: "Golf",
        sits: [
          "health"
        ],
        keywords: [
          "golf",
          "sport"
        ]
      },
      {
        id: "volleyball",
        label: "배구",
        labelEn: "Volleyball",
        sits: [
          "health"
        ],
        keywords: [
          "volleyball",
          "sport",
          "team"
        ]
      },
      {
        id: "tennis",
        label: "테니스",
        labelEn: "Tennis",
        sits: [
          "health"
        ],
        keywords: [
          "tennis",
          "sport"
        ]
      },
      {
        id: "badminton",
        label: "배드민턴",
        labelEn: "Badminton",
        sits: [
          "health"
        ],
        keywords: [
          "badminton",
          "sport"
        ]
      },
      {
        id: "table-tennis",
        label: "탁구",
        labelEn: "Table tennis",
        sits: [
          "health"
        ],
        keywords: [
          "table tennis",
          "sport"
        ]
      },
      {
        id: "swim",
        label: "수영",
        labelEn: "Swimming",
        sits: [
          "health"
        ],
        keywords: [
          "swim",
          "pool"
        ]
      },
      {
        id: "bike",
        label: "자전거",
        labelEn: "Cycling",
        sits: [
          "health"
        ],
        keywords: [
          "bike",
          "bicycle",
          "ride"
        ]
      },
      {
        id: "ski",
        label: "스키/스노보드",
        labelEn: "Skiing / Snowboarding",
        sits: [
          "health"
        ],
        keywords: [
          "ski",
          "snowboard",
          "snow"
        ]
      },
      {
        id: "skate",
        label: "아이스 스케이트",
        labelEn: "Ice skating",
        sits: [
          "health"
        ],
        keywords: [
          "skate",
          "ice"
        ]
      },
      {
        id: "jogging",
        label: "조깅",
        labelEn: "Jogging",
        sits: [
          "health"
        ],
        keywords: [
          "jog",
          "run",
          "running",
          "park"
        ]
      },
      {
        id: "walking",
        label: "걷기",
        labelEn: "Walking",
        sits: [
          "health"
        ],
        keywords: [
          "walk",
          "park"
        ]
      },
      {
        id: "yoga",
        label: "요가",
        labelEn: "Yoga",
        sits: [
          "health"
        ],
        keywords: [
          "yoga",
          "stretch"
        ]
      },
      {
        id: "hiking",
        label: "하이킹, 트레킹",
        labelEn: "Hiking / Trekking",
        sits: [
          "health"
        ],
        keywords: [
          "hike",
          "hiking",
          "mountain",
          "trail"
        ]
      },
      {
        id: "fishing",
        label: "낚시",
        labelEn: "Fishing",
        sits: [
          "health"
        ],
        keywords: [
          "fishing",
          "fish",
          "river"
        ]
      },
      {
        id: "gym",
        label: "헬스",
        labelEn: "Working out at the gym",
        sits: [
          "health"
        ],
        keywords: [
          "gym",
          "exercise",
          "workout"
        ]
      },
      {
        id: "taekwondo",
        label: "태권도",
        labelEn: "Taekwondo",
        sits: [
          "health"
        ],
        keywords: [
          "taekwondo",
          "exercise"
        ]
      },
      {
        id: "exercise-class",
        label: "운동 수업 수강하기",
        labelEn: "Taking exercise classes",
        sits: [
          "health"
        ],
        keywords: [
          "exercise",
          "class",
          "gym"
        ]
      },
      {
        id: "none",
        label: "운동을 전혀 하지 않음",
        labelEn: "I never exercise",
        sits: [],
        keywords: [
          "health",
          "tired"
        ]
      }
    ]
  },
  {
    id: "vacation",
    part: 4,
    multi: true,
    min: 1,
    title: "귀하는 어떤 휴가나 출장을 다녀온 경험이 있습니까? (한 개 이상 선택)",
    titleEn: "What vacation or business trip experiences have you had? (Select one or more)",
    options: [
      {
        id: "domestic-business",
        label: "국내 출장",
        labelEn: "Domestic business trips",
        sits: [
          "travel",
          "tech"
        ],
        keywords: [
          "business trip",
          "work",
          "hotel",
          "trip"
        ]
      },
      {
        id: "overseas-business",
        label: "해외출장",
        labelEn: "Overseas business trips",
        sits: [
          "travel",
          "tech"
        ],
        keywords: [
          "business trip",
          "flight",
          "airport",
          "country"
        ]
      },
      {
        id: "staycation",
        label: "집에서 보내는 휴가",
        labelEn: "Vacations at home",
        sits: [
          "home",
          "leisure"
        ],
        keywords: [
          "home",
          "relax",
          "weekend",
          "vacation"
        ]
      },
      {
        id: "domestic",
        label: "국내 여행",
        labelEn: "Domestic travel",
        sits: [
          "travel"
        ],
        keywords: [
          "trip",
          "travel",
          "city",
          "beach"
        ]
      },
      {
        id: "overseas",
        label: "해외여행",
        labelEn: "Overseas travel",
        sits: [
          "travel"
        ],
        keywords: [
          "trip",
          "travel",
          "country",
          "flight",
          "airport"
        ]
      }
    ]
  }
];

/** 난이도 자가 평가 1~6단계 */
export const OPIC_DIFFICULTY_LEVELS = [
  { level: 1, label: "10단어 이하의 단어로 말할 수 있다.", labelEn: "I can say words, but not much more. I can say fewer than 10 words." },
  { level: 2, label: "기본적인 물건, 색깔, 요일, 음식, 옷, 숫자 등을 말할 수 있다. 완전한 문장이나 간단한 질문은 어렵다.", labelEn: "I can say basic words for objects, colors, days of the week, food, clothes, and numbers. I have trouble making complete sentences or asking simple questions." },
  { level: 3, label: "나, 직장, 친숙한 사람과 장소, 일상에 대한 기본 정보를 간단한 문장으로 전하고 간단한 질문을 할 수 있다.", labelEn: "I can give basic information about myself, my work, familiar people and places, and my daily life in simple sentences, and I can ask simple questions." },
  { level: 4, label: "나, 일상, 일·학교, 취미에 대해 간단한 대화를 하고, 친숙한 주제에 대해 간단한 문장들을 쉽게 만든다. 필요한 것을 얻기 위한 질문도 한다.", labelEn: "I can have simple conversations about myself, my daily life, work or school, and my hobbies, and easily make simple sentences on familiar topics. I can also ask questions to get what I need." },
  { level: 5, label: "친숙한 주제와 가정, 일·학교, 개인·사회적 관심사에 대해 대화하고, 일어난 일·일어나고 있는 일·일어날 일을 문장을 연결해 말한다. 예기치 못한 상황에도 임기응변으로 대처한다.", labelEn: "I can talk about familiar topics, home, work or school, and personal and social interests, connecting sentences to talk about what happened, is happening, and will happen. I can also handle unexpected situations." },
  { level: 6, label: "일·학교, 개인 관심사, 시사 문제에 대한 어떤 대화나 토론에도 자신 있게 참여하고, 대부분의 주제를 높은 정확성과 폭넓은 어휘로 상세히 설명한다.", labelEn: "I can confidently take part in any conversation or discussion about work or school, personal interests, and current issues, and explain most topics in detail with high accuracy and a wide vocabulary." },
];

/** 설문 답 — 질문 id → 고른 선택지 id 목록. difficulty 에는 ['1'~'6'] */
export type OpicSurveyAnswers = Record<string, string[]>;

/* 저장 자체는 storage.ts 가 맡는다 — 기기 저장 + 로그인 시 서버 동기화 신호 (v3.6.17) */
export function loadOpicSurvey(): OpicSurveyAnswers | null {
  return loadStoredOpicSurvey();
}

export function saveOpicSurvey(answers: OpicSurveyAnswers): void {
  saveStoredOpicSurvey(answers);
}

function pickedOptions(answers: OpicSurveyAnswers): OpicSurveyOption[] {
  const out: OpicSurveyOption[] = [];
  OPIC_SURVEY_QUESTIONS.forEach((q) => {
    (answers[q.id] || []).forEach((id) => {
      const opt = q.options.find((o) => o.id === id);
      if (opt) out.push(opt);
    });
  });
  return out;
}

/** 설문 답에 맞는 상황 id — 많이 겹치는 순 */
export function surveySituations(answers: OpicSurveyAnswers | null): string[] {
  if (!answers) return [];
  const score = new Map<string, number>();
  pickedOptions(answers).forEach((opt) => opt.sits.forEach((sit) => score.set(sit, (score.get(sit) || 0) + 1)));
  return [...score.entries()].sort((a, b) => b[1] - a[1]).map(([sit]) => sit);
}

const SURVEY_GROUP_LABELS: Record<string, string> = {
  work: '직업',
  student: '학생',
  course: '수강',
  living: '거주',
  leisure: '여가',
  hobby: '취미·관심사',
  sports: '운동',
  vacation: '휴가·출장',
};

/** 설문 답을 항목별로 묶은 목록 — 카테고리 화면에서 정렬해 보여 준다 (v3.6.36) */
export function surveyGroups(answers: OpicSurveyAnswers | null): { label: string; values: string[] }[] {
  if (!answers) return [];
  const groups: { label: string; values: string[] }[] = [];
  const level = (answers.difficulty || [])[0];
  if (level) groups.push({ label: '난이도', values: [`${level}단계`] });
  OPIC_SURVEY_QUESTIONS.forEach((q) => {
    const values = (answers[q.id] || [])
      .map((id) => q.options.find((o) => o.id === id)?.label)
      .filter((v): v is string => Boolean(v));
    if (values.length) groups.push({ label: SURVEY_GROUP_LABELS[q.id] || q.title, values });
  });
  return groups;
}

/** 질문이 설문 답과 얼마나 맞는지 — 상황 일치 + 낱말 일치 */
export function surveyQuestionScore(
  question: { q: string; sit?: string },
  answers: OpicSurveyAnswers | null,
): number {
  if (!answers) return 0;
  const sits = surveySituations(answers);
  let score = question.sit && sits.indexOf(question.sit) >= 0 ? 3 : 0;
  const text = question.q.toLowerCase();
  pickedOptions(answers).forEach((opt) =>
    opt.keywords.forEach((word) => {
      if (text.indexOf(word) >= 0) score += 1;
    }),
  );
  return score;
}
