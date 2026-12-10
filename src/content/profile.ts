/**
 * 사이트에 표시되는 개인 정보의 단일 출처(single source of truth).
 * 이력서가 바뀌면 이 파일만 수정하면 됩니다.
 * 기준: 신호진 이력서 (2026.10)
 */

export const profile = {
  nameKo: "신호진",
  nameEn: "Hojin Shin",
  role: "인공 시각을 연구하는",
  intro:
    "전력·발열 제약으로 적은 수의 빛 점(phosphene)만 볼 수 있는 인공망막 사용자에게, 안전한 보행에 꼭 필요한 시각정보를 골라 전달하는 방법을 연구합니다.",
  affiliation: "가천대학교 컴퓨터공학과 3학년 · 학·석사 연계과정 · iNES 연구실 학부연구생",
  affiliationLines: ["가천대학교 컴퓨터공학과 3학년, 학·석사 연계과정", "iNES 연구실 학부연구생"],
  shortRole: "iNES 연구실 학부연구생",
  email: "tyui3024@gachon.ac.kr",
  phone: "010-4730-9024",
  github: "https://github.com/HoGenny",
  githubHandle: "HoGenny",
  resumeUrl: "/resume.pdf",
  resumeFileName: "신호진_이력서.pdf",
};

export const researchInterests = [
  "인공 시각(시각 보철)을 위한 컴퓨터 비전 및 시각정보 선택·배분 최적화",
  "시뮬레이션에서 실제 환경으로의 전이 (sim-to-real)",
  "접근성 AI, 신경 재활을 위한 행동 분석",
];

/** kind: 소식 알림에 표시할 앱 종류 (아이콘·색) */
export type NewsItem = { date: string; text: string; kind: "paper" | "project" | "lab" | "research" };

export const news: NewsItem[] = [
  { date: "2026.12", kind: "project", text: "DALM 앱 App Store 출시" },
  { date: "2026.12", kind: "paper", text: "AICCC 2026 (Tokyo) 제1저자 논문 채택, 구두 발표 예정" },
  { date: "2026.08", kind: "project", text: "P 프로젝트 DALM 시작, AI 파트 담당" },
  { date: "2026.07", kind: "lab", text: "iNES 연구실 행정 및 홈페이지 담당" },
  { date: "2026.02", kind: "research", text: "iNES 연구실 학부연구생으로 연구 시작" },
];

export type ResearchItem = {
  title: string;
  type: string;
  period?: string;
  /** 라벨이 붙은 상세 항목 (대표 연구용) */
  details?: { label: string; text: string }[];
  bullets?: string[];
  tags?: string[];
  featured?: boolean;
};

export const research: ResearchItem[] = [
  {
    title: "제한된 인공 시각을 위한 시각정보 선택·배분 연구",
    type: "개인 연구",
    period: "2026.02 – 현재",
    featured: true,
    details: [
      {
        label: "연구 질문",
        text: "전력·발열 제약으로 phosphene 수가 제한된 인공망막에서, 보행 안전에 필요한 시각정보(핵심 객체, 벽·바닥 같은 구조 정보 등)를 무엇을 얼마나 남길지 결정",
      },
      {
        label: "문제 정식화",
        text: "요소별 phosphene 할당을 예산 제약 아래 효용을 최대화하는 혼합정수최적화(MILP) 문제로 정식화하고, 빠른 greedy 할당기와 exact 해를 비교",
      },
      {
        label: "데이터와 라벨",
        text: "합성 실내 환경(ProcTHOR)과 실제 야외 보행 영상(SANPO)을 결합해 시각정보 중요도를 순서형 등급으로 정의하고, Dawid-Skene 확률적 합의 모델로 휴먼 라벨 신뢰도 검증",
      },
      {
        label: "실증 경로",
        text: "하드웨어팀과 협업해 배분 알고리즘의 인공망막 칩 구현을 검토하고, 연구실 선행연구 RPED(PLOS ONE 2024)를 베이스라인으로 비교",
      },
      {
        label: "진행 단계",
        text: "시뮬레이션 기반 1차 결과 AICCC 2026 구두 발표 채택 → 실제 보행 영상으로 확장한 알고리즘 논문(IEEE EMBC 2027 목표) → 칩 구현 및 휴먼 라벨 검증",
      },
    ],
    tags: ["MILP", "ProcTHOR", "SANPO", "Dawid-Skene", "Retinal Prosthesis"],
  },
  {
    title: "척수 손상 재활 연구",
    type: "연구실 공동 연구",
    bullets: [
      "DeepLabCut으로 흰쥐 행동 영상(Ladder test, BBB test)의 자세 추정 라벨링 수행 (신체 부위 14개 / 28개)",
      "척수 자극 보드의 자극 파라미터(주파수, 진폭, 펄스폭, charge-balanced biphasic 파형) 결정 회의 참여",
    ],
    tags: ["DeepLabCut", "Pose Estimation"],
  },
  {
    title: "AI 논문 리뷰 세미나",
    type: "연구실 AI팀 정기 발표",
    bullets: [
      "MLP, CNN, Sequence Models, Transformer, GAN, Diffusion 등 주요 딥러닝 모델의 핵심 논문을 주기적으로 리뷰·발표",
      "DDPM(Ho et al., NeurIPS 2020) 발표에서 ELBO, posterior 등 수식을 논문 전개 순서대로 직접 유도해 설명",
    ],
    tags: ["Diffusion", "Transformer", "GAN"],
  },
];

export type Publication = {
  title: string;
  authors: { name: string; me?: boolean }[];
  venue: string;
  place?: string;
  date: string;
  badges: string[];
  links?: { label: string; href: string }[];
};

export const publications: Publication[] = [
  {
    title:
      "Priority-Weighted Phosphene Allocation to Key Objects and Structural Regions for Retinal Prostheses",
    authors: [{ name: "Shin, H.", me: true }, { name: "Kim, H." }, { name: "Kim, J.*" }],
    venue: "9th Artificial Intelligence and Cloud Computing Conference (AICCC 2026)",
    place: "Tokyo",
    date: "2026.12",
    badges: ["Accepted", "Oral", "제1저자"],
  },
  {
    title:
      "Automated Rehabilitation Assessment System for Spinal Cord Injured Rats Using DeepLabCut-Based Ladder Test Analysis",
    authors: [
      { name: "Jung, G." },
      { name: "Shin, H.", me: true },
      { name: "Youn, M." },
      { name: "Jeon, M." },
      { name: "Baek, C." },
      { name: "Kim, J." },
    ],
    venue: "2026년 대한전자공학회 하계종합학술대회 (IEIE 2026)",
    place: "제주",
    date: "2026.06",
    badges: ["Poster", "공저자"],
  },
];

export type TimelineItem = {
  org: string;
  role: string;
  period: string;
  bullets?: string[];
  note?: string;
};

export const experience: TimelineItem[] = [
  {
    org: "iNES 연구실, 가천대학교",
    role: "연구실 행정 및 홈페이지 담당",
    period: "2026.07 – 현재",
    bullets: [
      "학부연구생 업무와 병행해 연구실 행정 서류 처리 담당",
      "연구실 홈페이지를 직접 제작해 운영하고, 학교 도메인 연결과 서버 구성 진행",
    ],
  },
  {
    org: "덕원테크",
    role: "전기직 사원",
    period: "2023.01 – 2024.03",
  },
  {
    org: "오일전자통신",
    role: "자재과 사원",
    period: "2020.12 – 2022.12",
    note: "삼성전자 1차 협력업체",
  },
];

export const education: TimelineItem[] = [
  {
    org: "가천대학교 바이오헬스의공학과",
    role: "석사 과정 (예정) · 학·석사 연계과정",
    period: "2027.09 – 2029.02",
  },
  {
    org: "가천대학교 컴퓨터공학과",
    role: "학사 과정",
    period: "2024.03 – 현재",
    bullets: ["평점 4.28 / 4.5", "iNES 연구실 학부연구생 (지도교수 김정석 교수님)"],
  },
];

export type SkillGroup = {
  label: string;
  /** icon: src/assets/tech/<icon>.svg 파일명 (없으면 텍스트만 표시) */
  items: { name: string; icon?: string }[];
};

export const skills: SkillGroup[] = [
  {
    label: "AI",
    items: [
      { name: "Python", icon: "python" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "Hugging Face Transformers" },
    ],
  },
  {
    label: "연구 도구",
    items: [{ name: "ProcTHOR" }, { name: "DeepLabCut" }, { name: "혼합정수최적화 (MILP)" }],
  },
  {
    label: "웹 · 클라우드",
    items: [
      { name: "JavaScript", icon: "javascript" },
      { name: "Node.js (Express)", icon: "nodejs" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "AWS Lambda · API Gateway · S3 · Comprehend", icon: "aws" },
      { name: "DynamoDB", icon: "dynamodb" },
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    label: "개발 환경",
    items: [
      { name: "Linux (Ubuntu)", icon: "linux" },
      { name: "Conda" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
];

export const certificates: string[] = [
  "정보처리기사 (필기 합격)",
  "정보처리기능사",
  "전기기능사",
  "전자캐드기능사",
  "승강기기능사",
];

export const volunteering = {
  org: "(사)하늘어린이집",
  title: "장애아동 학습지도 봉사",
  period: "2018.08 – 2026.08",
  summary: "총 19회 · 148시간 · 구미시 자원봉사센터",
  bullets: [
    "장애아동 학습보조 및 이동지원 (2018–2019, 11회 · 84시간)",
    "장애아동 학습지도지원 (2026.02 · 2026.08, 8회 · 64시간)",
  ],
};
