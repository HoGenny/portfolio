import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "polioo",
  title: "Polioo: 커스텀 템플릿 기반 포트폴리오 생성 플랫폼",
  summary:
    "사용자 입력 데이터를 템플릿에 적용해 포트폴리오 HTML을 자동 생성하고, S3에 업로드해 URL로 배포하는 플랫폼을 구현했습니다.",
  categoryKey: "full-stack",
  tags: ["html", "css", "bootstrap", "javascript", "nodejs", "mongodb", "aws", "netlify", "git", "github"],
  teamSize: 4,
  period: "2025.03 ~ 2025.06",
  highlights: [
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
