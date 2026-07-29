// ---------------------------------------------------------------------------
// 수강길잡이 — 하드코딩 Mock 데이터 (프론트엔드 디자인 초안 전용)
// 실제 API 연동 시 이 파일만 교체하고 컴포넌트 props 구조는 유지하세요.
// ---------------------------------------------------------------------------

export type CourseType = '전공필수' | '전공선택' | '교양필수' | '교양선택'

export interface IndustryTag {
  name: string
  score: number // 0~1 연관도
}

export interface HashtagStat {
  tag: string
  percent: number
}

export interface Course {
  id: string
  name: string
  professor: string
  department: string
  credit: number
  type: CourseType
  grade: number // 개설 학년
  fieldTags: string[] // 학문 분야
  industryTags: IndustryTag[] // 진로/산업 분야
  rating: number
  reviewCount: number
  aiSummary: string
  likedPercent: number
  hashtagStats: HashtagStat[]
}

export interface Review {
  id: string
  courseId: string
  rating: number
  hashtags: string[]
  content: string
  semester: string
}

export interface CurriculumCourse {
  courseId: string
  name: string
  credit: number
  category: CourseType | '관심분야'
  reason: string
}

export interface CurriculumSemester {
  semester: string
  label: string
  courses: CurriculumCourse[]
}

// --- 사전 정의 해시태그 (리뷰 작성용) --------------------------------------
export const PRESET_HASHTAGS = [
  '#꿀강의',
  '#널널함',
  '#과제많음',
  '#팀플많음',
  '#출석중요',
  '#시험어려움',
  '#교수님친절',
  '#실무중심',
  '#재수강비추',
  '#설명잘함',
  '#로드적당',
  '#성적잘줌',
]

// --- 학문 분야 카테고리 -----------------------------------------------------
export const FIELD_CATEGORIES = [
  { id: 'natural', name: '자연과학', desc: '수학 · 물리 · 화학 · 생명', icon: 'atom' },
  { id: 'engineering', name: '공학', desc: '전자 · 컴퓨터 · 기계 · 화공', icon: 'cpu' },
  { id: 'humanities', name: '인문', desc: '철학 · 역사 · 문학 · 언어', icon: 'book-open' },
  { id: 'social', name: '사회', desc: '경제 · 경영 · 심리 · 정치', icon: 'users' },
  { id: 'art', name: '예술·체육', desc: '디자인 · 음악 · 체육', icon: 'palette' },
  { id: 'convergence', name: '융합·교양', desc: '데이터 · SW · 글쓰기', icon: 'shapes' },
] as const

// --- 인기 검색어 ------------------------------------------------------------
export const POPULAR_KEYWORDS = [
  '반도체',
  '교양 꿀강의',
  '선형대수학',
  'AI·데이터사이언스',
  '통계',
  '경제학원론',
]

export const RECENT_KEYWORDS = ['미적분학', '자료구조', '심리학개론']

// --- 산업/진로 분야 ---------------------------------------------------------
export const INDUSTRY_FIELDS = [
  { id: 'semiconductor', name: '반도체', desc: '소자 · 공정 · 설계' },
  { id: 'ai', name: 'AI·데이터사이언스', desc: '머신러닝 · 통계 · 데이터' },
  { id: 'bio', name: '바이오·헬스케어', desc: '생명 · 의공 · 제약' },
  { id: 'fintech', name: '금융·핀테크', desc: '금융공학 · 계량 · 결제' },
  { id: 'content', name: '콘텐츠·미디어', desc: '영상 · 게임 · UX' },
  { id: 'mobility', name: '모빌리티·로봇', desc: '자율주행 · 제어 · 임베디드' },
]

// 사용자 학과 가정
export const USER_DEPARTMENT = '컴퓨터공학과'

// 현재 로그인한 사용자 (mock)
export interface CurrentUser {
  name: string
  major: string
  year: string
  savedCourseIds: string[]
  reviewIds: string[]
}

export const CURRENT_USER: CurrentUser = {
  name: '김한빛',
  major: '컴퓨터공학과',
  year: '3학년',
  savedCourseIds: ['c2', 'c8', 'c5', 'c11'],
  reviewIds: ['r1', 'r6', 'r9'],
}

// --- 과목 mock 데이터 (12개) -----------------------------------------------
export const COURSES: Course[] = [
  {
    id: 'c1',
    name: '미적분학1',
    professor: '홍길동',
    department: '수학과',
    credit: 3,
    type: '전공선택',
    grade: 1,
    fieldTags: ['수학', '자연과학'],
    industryTags: [
      { name: 'AI·데이터사이언스', score: 0.72 },
      { name: '반도체', score: 0.41 },
    ],
    rating: 4.2,
    reviewCount: 34,
    aiSummary:
      '과제와 퀴즈가 잦아 꾸준한 학습이 필요하지만, 개념 설명이 명확하다는 평가가 많습니다. 시험 난이도는 중상이며 예제 위주로 준비하면 무난하게 학점을 받을 수 있습니다. 이공계 전공 진입 전 기초를 다지기에 적합합니다.',
    likedPercent: 81,
    hashtagStats: [
      { tag: '#과제많음', percent: 72 },
      { tag: '#설명잘함', percent: 65 },
      { tag: '#출석중요', percent: 48 },
      { tag: '#시험어려움', percent: 33 },
    ],
  },
  {
    id: 'c2',
    name: '선형대수학',
    professor: '김수리',
    department: '수학과',
    credit: 3,
    type: '전공선택',
    grade: 2,
    fieldTags: ['수학', '자연과학'],
    industryTags: [
      { name: 'AI·데이터사이언스', score: 0.88 },
      { name: '반도체', score: 0.35 },
    ],
    rating: 4.5,
    reviewCount: 52,
    aiSummary:
      '머신러닝·그래픽스의 토대가 되는 과목으로, 행렬 연산을 직관적으로 풀어 설명한다는 후기가 많습니다. 개념 이해 중심의 시험이라 암기보다 원리 파악이 중요합니다. AI 진로를 생각한다면 강력히 추천됩니다.',
    likedPercent: 89,
    hashtagStats: [
      { tag: '#설명잘함', percent: 78 },
      { tag: '#실무중심', percent: 54 },
      { tag: '#로드적당', percent: 51 },
      { tag: '#시험어려움', percent: 29 },
    ],
  },
  {
    id: 'c3',
    name: '수학의 이해',
    professor: '박기초',
    department: '교양학부',
    credit: 2,
    type: '교양선택',
    grade: 1,
    fieldTags: ['수학', '교양'],
    industryTags: [{ name: 'AI·데이터사이언스', score: 0.28 }],
    rating: 3.9,
    reviewCount: 21,
    aiSummary:
      '수학에 부담을 느끼는 학생을 위한 교양 강의로, 일상 속 사례를 통해 개념을 풀어냅니다. 과제 부담이 적고 출석과 참여를 중시합니다. 편하게 학점을 채우고 싶은 비이공계 학생에게 알맞습니다.',
    likedPercent: 74,
    hashtagStats: [
      { tag: '#널널함', percent: 68 },
      { tag: '#꿀강의', percent: 61 },
      { tag: '#출석중요', percent: 55 },
    ],
  },
  {
    id: 'c4',
    name: '자료구조',
    professor: '이알고',
    department: '컴퓨터공학과',
    credit: 3,
    type: '전공필수',
    grade: 2,
    fieldTags: ['컴퓨터', '공학'],
    industryTags: [
      { name: 'AI·데이터사이언스', score: 0.66 },
      { name: '콘텐츠·미디어', score: 0.44 },
    ],
    rating: 4.1,
    reviewCount: 68,
    aiSummary:
      '코딩테스트와 이후 전공의 기반이 되는 필수 과목입니다. 매주 구현 과제가 있어 로드가 상당하지만, 실력 향상 체감이 크다는 평이 많습니다. 취업을 준비한다면 반드시 탄탄히 들어야 할 과목입니다.',
    likedPercent: 83,
    hashtagStats: [
      { tag: '#과제많음', percent: 81 },
      { tag: '#실무중심', percent: 70 },
      { tag: '#설명잘함', percent: 52 },
      { tag: '#시험어려움', percent: 47 },
    ],
  },
  {
    id: 'c5',
    name: '반도체소자공학',
    professor: '최소자',
    department: '전자공학과',
    credit: 3,
    type: '전공선택',
    grade: 3,
    fieldTags: ['전자', '공학'],
    industryTags: [
      { name: '반도체', score: 0.95 },
      { name: '모빌리티·로봇', score: 0.38 },
    ],
    rating: 4.3,
    reviewCount: 41,
    aiSummary:
      '반도체 산업 진출을 목표로 하는 학생에게 핵심이 되는 과목입니다. 물성·소자 이론이 깊어 예습이 중요하며, 산업 현장과 연결된 사례가 풍부합니다. 관련 인턴·채용 준비에 직접적으로 도움이 됩니다.',
    likedPercent: 86,
    hashtagStats: [
      { tag: '#실무중심', percent: 74 },
      { tag: '#시험어려움', percent: 58 },
      { tag: '#설명잘함', percent: 49 },
    ],
  },
  {
    id: 'c6',
    name: '디지털논리회로',
    professor: '정회로',
    department: '전자공학과',
    credit: 3,
    type: '전공필수',
    grade: 2,
    fieldTags: ['전자', '공학'],
    industryTags: [
      { name: '반도체', score: 0.71 },
      { name: '모빌리티·로봇', score: 0.52 },
    ],
    rating: 3.8,
    reviewCount: 37,
    aiSummary:
      '논리 게이트부터 순차회로까지 하드웨어 설계의 기초를 다룹니다. 실습 보고서 비중이 높아 팀 활동이 잦습니다. 반도체·임베디드 분야의 필수 선수과목으로 자주 언급됩니다.',
    likedPercent: 70,
    hashtagStats: [
      { tag: '#팀플많음', percent: 64 },
      { tag: '#과제많음', percent: 55 },
      { tag: '#출석중요', percent: 40 },
    ],
  },
  {
    id: 'c7',
    name: '통계학입문',
    professor: '한통계',
    department: '통계학과',
    credit: 3,
    type: '전공선택',
    grade: 2,
    fieldTags: ['통계', '자연과학'],
    industryTags: [
      { name: 'AI·데이터사이언스', score: 0.83 },
      { name: '금융·핀테크', score: 0.6 },
    ],
    rating: 4.0,
    reviewCount: 45,
    aiSummary:
      '데이터 분석의 언어인 통계를 처음 배우는 학생에게 적합합니다. 개념과 계산이 균형 있게 나오며 실습에 R을 활용합니다. 데이터 사이언스·금융 진로 모두에 폭넓게 쓰입니다.',
    likedPercent: 79,
    hashtagStats: [
      { tag: '#설명잘함', percent: 62 },
      { tag: '#실무중심', percent: 57 },
      { tag: '#로드적당', percent: 50 },
    ],
  },
  {
    id: 'c8',
    name: '기계학습',
    professor: '오러닝',
    department: '컴퓨터공학과',
    credit: 3,
    type: '전공선택',
    grade: 3,
    fieldTags: ['컴퓨터', '공학'],
    industryTags: [
      { name: 'AI·데이터사이언스', score: 0.97 },
      { name: '금융·핀테크', score: 0.55 },
    ],
    rating: 4.6,
    reviewCount: 59,
    aiSummary:
      'AI 분야의 대표 과목으로, 이론과 프로젝트가 균형 있게 구성됩니다. 선형대수·통계 배경이 있으면 수월하며 팀 프로젝트 비중이 높습니다. 관련 진로 학생들의 만족도가 매우 높습니다.',
    likedPercent: 91,
    hashtagStats: [
      { tag: '#실무중심', percent: 82 },
      { tag: '#팀플많음', percent: 66 },
      { tag: '#설명잘함', percent: 60 },
      { tag: '#시험어려움', percent: 44 },
    ],
  },
  {
    id: 'c9',
    name: '경제학원론',
    professor: '서경제',
    department: '경제학과',
    credit: 3,
    type: '전공선택',
    grade: 1,
    fieldTags: ['경제', '사회'],
    industryTags: [{ name: '금융·핀테크', score: 0.78 }],
    rating: 4.0,
    reviewCount: 63,
    aiSummary:
      '경제학적 사고의 기초를 잡아주는 입문 과목입니다. 그래프 해석이 핵심이며 시험은 개념 응용 위주입니다. 금융·경영 진로를 고려하는 학생에게 기본이 되는 과목입니다.',
    likedPercent: 77,
    hashtagStats: [
      { tag: '#설명잘함', percent: 58 },
      { tag: '#성적잘줌', percent: 49 },
      { tag: '#출석중요', percent: 45 },
    ],
  },
  {
    id: 'c10',
    name: '심리학개론',
    professor: '남마음',
    department: '심리학과',
    credit: 3,
    type: '교양선택',
    grade: 1,
    fieldTags: ['심리', '사회'],
    industryTags: [{ name: '콘텐츠·미디어', score: 0.46 }],
    rating: 4.4,
    reviewCount: 88,
    aiSummary:
      '인간 행동과 마음의 원리를 폭넓게 다루는 인기 교양입니다. 강의 몰입도가 높고 사례가 풍부하다는 평이 많습니다. 부담이 크지 않아 교양 학점으로 널리 추천됩니다.',
    likedPercent: 88,
    hashtagStats: [
      { tag: '#꿀강의', percent: 71 },
      { tag: '#설명잘함', percent: 64 },
      { tag: '#널널함', percent: 52 },
    ],
  },
  {
    id: 'c11',
    name: '컴퓨터구조',
    professor: '구조현',
    department: '컴퓨터공학과',
    credit: 3,
    type: '전공필수',
    grade: 3,
    fieldTags: ['컴퓨터', '공학'],
    industryTags: [
      { name: '반도체', score: 0.62 },
      { name: '모빌리티·로봇', score: 0.4 },
    ],
    rating: 3.7,
    reviewCount: 29,
    aiSummary:
      'CPU·메모리 등 컴퓨터 내부 동작 원리를 다룹니다. 개념이 추상적이라 초반 진입 장벽이 있으나, 시스템 이해에 필수적입니다. 하드웨어·반도체 진로와의 연결성이 높습니다.',
    likedPercent: 68,
    hashtagStats: [
      { tag: '#시험어려움', percent: 61 },
      { tag: '#출석중요', percent: 43 },
      { tag: '#설명잘함', percent: 38 },
    ],
  },
  {
    id: 'c12',
    name: '창의적 글쓰기',
    professor: '문글쓰',
    department: '교양학부',
    credit: 2,
    type: '교양필수',
    grade: 1,
    fieldTags: ['글쓰기', '교양', '인문'],
    industryTags: [{ name: '콘텐츠·미디어', score: 0.5 }],
    rating: 3.5,
    reviewCount: 12,
    aiSummary:
      '글쓰기 기초와 첨삭 위주로 진행되는 필수 교양입니다. 매주 짧은 과제가 있지만 부담은 적은 편입니다. 리뷰가 아직 많지 않아 평가가 갈릴 수 있습니다.',
    likedPercent: 64,
    hashtagStats: [
      { tag: '#과제많음', percent: 50 },
      { tag: '#출석중요', percent: 42 },
    ],
  },
]

// --- 리뷰 mock 데이터 -------------------------------------------------------
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    courseId: 'c1',
    rating: 5,
    hashtags: ['#설명잘함', '#과제많음'],
    content:
      '과제가 매주 있어서 바쁘지만 그만큼 개념이 확실히 잡힙니다. 교수님이 질문을 잘 받아주세요.',
    semester: '2025-2',
  },
  {
    id: 'r2',
    courseId: 'c1',
    rating: 4,
    hashtags: ['#출석중요', '#시험어려움'],
    content: '출석 체크가 엄격합니다. 중간고사가 생각보다 어려웠어요. 예제 반복이 중요합니다.',
    semester: '2025-1',
  },
  {
    id: 'r3',
    courseId: 'c1',
    rating: 4,
    hashtags: ['#설명잘함'],
    content: '판서 강의라 필기가 중요합니다. 기초를 탄탄히 하기 좋아요.',
    semester: '2024-2',
  },
  {
    id: 'r4',
    courseId: 'c1',
    rating: 5,
    hashtags: ['#로드적당', '#성적잘줌'],
    content: '생각보다 성적을 후하게 주셔서 만족스러웠습니다. 강의 속도가 적당해요.',
    semester: '2024-2',
  },
  {
    id: 'r5',
    courseId: 'c1',
    rating: 3,
    hashtags: ['#과제많음'],
    content: '내용은 좋은데 과제량이 부담스러웠습니다. 시간 관리 필수.',
    semester: '2024-1',
  },
  {
    id: 'r6',
    courseId: 'c2',
    rating: 5,
    hashtags: ['#설명잘함', '#실무중심'],
    content: 'AI 준비하는 사람이라면 꼭 들으세요. 행렬을 직관적으로 설명해주십니다.',
    semester: '2025-2',
  },
  {
    id: 'r7',
    courseId: 'c2',
    rating: 4,
    hashtags: ['#로드적당'],
    content: '난이도가 있지만 따라가면 얻는 게 많습니다.',
    semester: '2025-1',
  },
  {
    id: 'r8',
    courseId: 'c8',
    rating: 5,
    hashtags: ['#실무중심', '#팀플많음'],
    content: '프로젝트 중심이라 실전 감각이 확 늘었습니다. 팀원 운은 필요해요.',
    semester: '2025-2',
  },
  {
    id: 'r9',
    courseId: 'c12',
    rating: 4,
    hashtags: ['#출석중요'],
    content: '첫 수강평 남깁니다. 부담 없이 들을 만해요.',
    semester: '2025-2',
  },
]

// --- 커리큘럼 추천 결과 mock -----------------------------------------------
export const CURRICULUM_RESULT: CurriculumSemester[] = [
  {
    semester: '2026-1',
    label: '3학년 1학기',
    courses: [
      {
        courseId: 'c4',
        name: '자료구조',
        credit: 3,
        category: '전공필수',
        reason: '후속 전공의 선수과목으로 우선 배치가 필요합니다.',
      },
      {
        courseId: 'c2',
        name: '선형대수학',
        credit: 3,
        category: '전공선택',
        reason: '관심 분야인 AI의 수학적 토대로 연관도가 높습니다.',
      },
      {
        courseId: 'c7',
        name: '통계학입문',
        credit: 3,
        category: '관심분야',
        reason: '데이터사이언스 진로와 연결되며 전공선택 학점으로 인정됩니다.',
      },
    ],
  },
  {
    semester: '2026-2',
    label: '3학년 2학기',
    courses: [
      {
        courseId: 'c11',
        name: '컴퓨터구조',
        credit: 3,
        category: '전공필수',
        reason: '졸업요건상 반드시 이수해야 하는 전공필수 과목입니다.',
      },
      {
        courseId: 'c8',
        name: '기계학습',
        credit: 3,
        category: '관심분야',
        reason: '선형대수·통계 이수 후 수강 시 이해도가 높아집니다.',
      },
      {
        courseId: 'c5',
        name: '반도체소자공학',
        credit: 3,
        category: '전공선택',
        reason: '반도체 분야 연관도가 높고 전공선택 학점으로 인정됩니다.',
      },
    ],
  },
  {
    semester: '2027-1',
    label: '4학년 1학기',
    courses: [
      {
        courseId: 'c6',
        name: '디지털논리회로',
        credit: 3,
        category: '전공선택',
        reason: '반도체·임베디드 심화 과목의 선수과목으로 배치했습니다.',
      },
      {
        courseId: 'c9',
        name: '경제학원론',
        credit: 3,
        category: '관심분야',
        reason: '핀테크 관심을 반영해 균형 있는 학점 구성을 제안합니다.',
      },
    ],
  },
]

// --- 유틸 -------------------------------------------------------------------
export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id)
}

export function getReviewsByCourse(courseId: string): Review[] {
  return REVIEWS.filter((r) => r.courseId === courseId)
}

// 리뷰 자유 텍스트에서 해시태그를 흉내내어 추천 (단순 keyword 매칭 mock)
export function suggestHashtags(text: string): string[] {
  const rules: { keywords: string[]; tag: string }[] = [
    { keywords: ['과제', '숙제', '레포트', '보고서'], tag: '#과제많음' },
    { keywords: ['팀플', '팀프로젝트', '조별'], tag: '#팀플많음' },
    { keywords: ['출석', '지각'], tag: '#출석중요' },
    { keywords: ['시험', '중간', '기말', '어려'], tag: '#시험어려움' },
    { keywords: ['꿀', '편하', '쉬웠', '쉬움'], tag: '#꿀강의' },
    { keywords: ['설명', '이해', '판서'], tag: '#설명잘함' },
    { keywords: ['친절', '질문'], tag: '#교수님친절' },
    { keywords: ['실무', '프로젝트', '실습'], tag: '#실무중심' },
    { keywords: ['성적', '학점', '후하'], tag: '#성적잘줌' },
    { keywords: ['널널', '여유'], tag: '#널널함' },
  ]
  const found = new Set<string>()
  rules.forEach((rule) => {
    if (rule.keywords.some((k) => text.includes(k))) found.add(rule.tag)
  })
  return Array.from(found)
}

// 산업 태그로 과목 필터링 + 연관도 정렬
export function coursesByIndustry(industryName: string): Course[] {
  return COURSES.filter((c) =>
    c.industryTags.some((t) => t.name === industryName),
  ).sort((a, b) => {
    const sa = a.industryTags.find((t) => t.name === industryName)?.score ?? 0
    const sb = b.industryTags.find((t) => t.name === industryName)?.score ?? 0
    return sb - sa
  })
}

export function industryScore(course: Course, industryName: string): number {
  return course.industryTags.find((t) => t.name === industryName)?.score ?? 0
}
