import type { ProjectMeta } from "../../../features/projects/model";

const meta: ProjectMeta = {
  slug: "serverless-ai-guestbook",
  title: "Serverless AI 방명록 서비스",
  summary:
    "서버 없이 AWS 관리형 서비스만으로 만든 방명록입니다. 글을 저장할 때 Amazon Comprehend로 감정을 분석해, 부정적인 글은 게시를 보류합니다.",
  categoryKey: "cloud",
  tags: ["aws", "nodejs", "dynamodb", "javascript"],
  teamSize: 1,
  period: "2025.11 ~ 2025.12",
  order: 2,
  role: "개인 프로젝트 · 클라우드 네이티브 수업",
  thumbnail: "/projects/serverless-ai-guestbook.webp",
  highlights: [
    "S3 → API Gateway → Lambda 3개 → DynamoDB로 서버 없이 구성",
    "Comprehend 감정 분석으로 부정적인 글은 pending 보류",
    "UpdateExpression으로 동시에 눌러도 정확한 좋아요",
    "IAM 권한, CORS 문제 해결",
  ],
  links: { demo: "", github: "https://github.com/HoGenny/serverless-ai-guestbook" },
};

export default meta;
