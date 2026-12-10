import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "polioo",
  title: "Polioo: 템플릿 기반 포트폴리오 생성 플랫폼",
  summary:
    "내용을 입력하면 템플릿에 맞춰 포트폴리오 페이지를 만들어 URL로 공개해 주는 플랫폼입니다. 4명이 함께 만든 v1(Node.js, S3 배포)을 2026년 12월 Next.js와 TypeScript로 다시 만들었습니다.",
  categoryKey: "full-stack",
  tags: ["nextjs", "typescript", "tailwindcss", "mongodb", "nodejs", "aws"],
  teamSize: 4,
  period: "2025.03 ~ 2026.12",
  featured: true,
  order: 3,
  role: "팀 프로젝트",
  thumbnail: "/projects/polioo.webp",
  highlights: [
    "v1(팀, 백엔드): 입력 데이터로 HTML을 만들어 S3에 올리고 바로 접속되는 주소 제공",
    "v2(개인): HTML 파일 대신 데이터를 저장해 수정이 바로 반영되도록 재설계",
    "편집 미리보기와 공개 페이지가 같은 템플릿 컴포넌트 사용(컨테이너 쿼리)",
    "zod 스키마 하나로 클라이언트·서버 검증, 서비스 로직 테스트와 GitHub Actions CI",
  ],
  links: {
    demo: "https://meek-medovik-7b99eb.netlify.app/",
    github: "https://github.com/HoGenny/polioo",
  },
};

export default meta;
