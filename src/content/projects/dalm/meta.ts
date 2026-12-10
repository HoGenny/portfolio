import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "dalm",
  title: "DALM: 닮은 순간을 찾아주는 사진 엽서 앱",
  summary:
    "서로 다른 사람이 올린 일상 사진에서 닮은 순간을 찾아 엽서로 주고받게 해 주는 모바일 앱입니다. 5명이 함께 만들어 App Store에 출시했고, AI 파트에서 이미지 유사도 매칭 파이프라인을 설계했습니다.",
  categoryKey: "ai",
  tags: ["python", "pytorch", "fastapi", "flutter", "docker"],
  teamSize: 5,
  period: "2026.08 ~ 현재",
  featured: true,
  order: 1,
  status: "App Store 출시",
  role: "AI 파트 담당",
  highlights: [
    "장면 백본을 CLIP에서 DreamSim ensemble로 바꿔 '묘하게 닮은' 사진 검색 정확도 1.7배",
    "학습 헤드와 zero-shot을 섞은 사진 검사로 재현율 0.86 → 0.94, 일상 사진 잘못 거절 1.4%",
    "재정렬 가중치를 데이터로 다시 정해 R@1 0.052 → 0.115",
    "VLM으로 닮은 이유 문장 생성, 실패하면 템플릿 문장으로 대체",
  ],
  thumbnail: "/projects/dalm.webp",
  links: {
    appStore: "https://apps.apple.com/kr/app/%EB%8B%AE-dalm/id6845113881",
    github: "https://github.com/Team-DALM",
  },
};

export default meta;
