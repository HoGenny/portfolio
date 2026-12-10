import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "galaxy-defender",
  title: "Galaxy Defender: Infinite Stages",
  summary:
    "Java Swing으로 만든 무한 스테이지 종스크롤 슈팅 게임입니다. 약 60FPS 게임 루프, 세 단계로 바뀌는 보스 패턴, Top 5 리더보드를 구현했습니다.",
  categoryKey: "java",
  tags: ["java"],
  teamSize: 1,
  period: "2025.12",
  order: 8,
  more: true,
  role: "개인 프로젝트 · Java 수업",
  thumbnail: "/projects/galaxy-defender.webp",
  highlights: [
    "게임 규칙(GameWorld)과 화면(GamePanel)을 나눈 객체 구조",
    "스테이지에 따라 적 간격, 보스 체력, 목표 점수가 식으로 늘어나는 무한 스테이지",
    "부채꼴 → 조준(atan2) → 원형 탄막으로 바뀌는 보스 패턴",
    "scores.txt Top 5 리더보드, 리소스가 없어도 멈추지 않는 처리",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/galaxy-defender" },
};

export default meta;
