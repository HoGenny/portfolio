import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "serverless-ai-guestbook",
  title: "Serverless AI 방명록 서비스",
  summary:
    "Lambda/API Gateway/DynamoDB/S3로 서버리스 방명록을 구축하고, Comprehend 감정 분석으로 부정 콘텐츠를 자동 필터링했습니다.",
  categoryKey: "cloud",
  tags: ["aws", "nodejs", "dynamodb", "javascript", "git", "github"],
  teamSize: 1,
  period: "2025.11 ~ 2025.12",
  order: 2,
  role: "개인 프로젝트",
  thumbnail: "/projects/serverless-ai-guestbook.webp",
  highlights: [
    "기능별 Lambda 분리(MSA 스타일): write/read/like",
    "Comprehend 감정 분석으로 Negative → pending 처리",
    "DynamoDB UpdateCommand로 likes 원자적 증가 처리",
    "IAM 권한/ CORS 이슈 해결",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/university-cloudnative-final-project" },
};

export default meta;
