import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "phosphene-cam",
  title: "Phosphene Cam: 브라우저에서 보는 인공 시각",
  summary:
    "웹캠, 사진, 영상을 인공 망막 사용자가 보는 것처럼 빛 점(포스핀)으로 바꿔 실시간으로 보여 주는 웹 시뮬레이터입니다. 전극 수와 배열, 실제 이식 장치의 결함을 조절하며 무엇이 남고 무엇이 사라지는지 직접 볼 수 있습니다.",
  categoryKey: "research",
  tags: ["typescript", "vite", "canvas"],
  teamSize: 1,
  period: "2026.12",
  featured: true,
  order: 3,
  role: "개인 프로젝트",
  highlights: [
    "전극 16~4,096개, Argus II·PRIMA를 흉내 낸 프리셋, 벌집형·격자형 배열과 원형 시야",
    "밝기·윤곽 두 가지 부호화와 밝기 단계 양자화, 잔상",
    "고장 전극, 점 크기 불균일, 위치 오차 같은 실제 이식 장치의 결함 재현",
    "누적 합 테이블로 전극마다 O(1) 샘플링, 4,096개에서도 실시간 렌더링",
    "모든 처리를 브라우저 안에서 해 영상이 밖으로 나가지 않음",
  ],
  thumbnail: "/projects/phosphene-cam.webp",
  links: {
    demo: "https://hogenny.github.io/phosphene-cam/",
    github: "https://github.com/HoGenny/phosphene-cam",
  },
};

export default meta;
