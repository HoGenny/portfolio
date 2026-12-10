import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "portfolio",
  title: "Portfolio: 연구와 프로젝트를 모은 개인 사이트",
  summary:
    "지금 보고 계신 사이트입니다. 연구, 논문, 프로젝트, 이력을 한 페이지에 모았고, 콘텐츠는 MDX와 TypeScript 데이터로 관리합니다. 연구를 직접 만져 볼 수 있도록 포스핀 시뮬레이션을 넣었습니다.",
  categoryKey: "frontend",
  tags: ["react", "typescript", "vite", "tailwindcss", "mdx", "netlify"],
  teamSize: 1,
  period: "2025.12 ~ 현재",
  featured: true,
  order: 4,
  role: "개인 프로젝트",
  highlights: [
    "프로젝트 상세는 case-study.mdx, 목록 정보는 meta.ts로 나눠 관리",
    "프로필·연구·논문·이력을 profile.ts 하나에서 관리",
    "전극 수 슬라이더로 장면이 포스핀으로 바뀌는 연구 소개 패널",
    "스크롤 위치에 따라 채워지는 섹션 메뉴, '동작 줄이기' 설정을 따르는 애니메이션",
  ],
  thumbnail: "/projects/portfolio.webp",
  links: {
    demo: "https://singular-clafoutis-fd1e7b.netlify.app/",
    github: "https://github.com/HoGenny/portfolio",
  },
};

export default meta;
