import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "dalm",
  title: "DALM: 닮은 순간을 찾아주는 사진 엽서 앱",
  summary:
    "서로 다른 사람이 올린 일상 사진에서 닮은 순간을 찾아 엽서로 주고받게 해 주는 모바일 앱입니다. 5명이 함께 만들어 App Store에 출시했고, AI 파트에서 이미지 유사도 매칭 파이프라인을 설계했습니다.",
  categoryKey: "ai",
  tags: ["flutter", "fastapi", "python", "pytorch"],
  teamSize: 5,
  period: "2026.08 ~ 현재",
  order: 1,
  status: "App Store 출시",
  role: "AI 파트 담당",
  highlights: [
    "시스템 아키텍처와 이미지 유사도 매칭 딥러닝 파이프라인 설계",
    "매칭된 사진의 닮은 부분을 문구로 설명하는 기능 기획",
    "부적절한 사진 필터링 기능과 모델 재학습 방안 기획",
  ],
  thumbnail: "/projects/dalm.webp",
  links: {
    appStore: "https://apps.apple.com/kr/app/%EB%8B%AE-dalm/id6845113881",
    github: "https://github.com/Team-DALM",
  },
};

export default meta;
