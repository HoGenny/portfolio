import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "polioo",
  title: "Polioo: 템플릿 기반 포트폴리오 생성 플랫폼",
  summary:
    "내용을 입력하면 템플릿에 맞춰 포트폴리오 페이지를 만들어 URL로 공개해 주는 플랫폼입니다. 4명이 함께 만든 v1(Node.js, S3 배포)을 2026년 12월 Next.js와 TypeScript로 다시 만들었습니다.",
  categoryKey: "full-stack",
  tags: ["nextjs", "typescript", "tailwindcss", "mongodb", "nodejs", "aws"],
  teamSize: 4,
  period: "2025.03 ~ 2025.06, 2026.12 v2",
  order: 3,
  role: "팀 프로젝트 · v2 개인 재구축",
  thumbnail: "/projects/polioo.webp",
  highlights: [
    "v2: Next.js 16 App Router와 Partial Prerender로 재구축, GitHub Actions CI 구성",
    "템플릿 엔진 없이 백엔드에서 플레이스홀더 치환 로직 직접 구현",
    "S3 정적 호스팅(Content-Type/utf-8) 처리로 다운로드/한글 깨짐 해결",
    "cheerio로 og:image/img 파싱하여 썸네일 자동 추출",
    "localStorage 임시 저장으로 폼 입력 UX 개선",
  ],
  links: {
    demo: "https://meek-medovik-7b99eb.netlify.app/",
    github: "https://github.com/HoGenny/polioo",
  },
};

export default meta;
