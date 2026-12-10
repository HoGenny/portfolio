import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "galaxy-defender",
  title: "Galaxy Defender: Infinite Stages",
  summary:
    "Java Swing 기반 무한 스테이지 슈팅 게임. 60FPS 게임 루프, 다단계 보스 패턴, 리더보드 기능까지 구현했습니다.",
  categoryKey: "java",
  tags: ["java", "eclipse"],
  teamSize: 1,
  period: "2025.12",
  order: 5,
  role: "개인 프로젝트",
  thumbnail: "/projects/galaxy-defender.webp",
  highlights: [
    "Player/Enemy/Boss 등 클래스로 책임 분리(OOP)",
    "Thread 기반 60FPS 게임 루프 구현",
    "atan2 조준 사격, sin 물결 이동 등 수학 로직 적용",
    "scores.txt Top5 리더보드 저장/정렬",
    "리소스 실패 시 Safe Mode로 안정성 확보",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/javafinal-galaxy-defender" },
};

export default meta;
