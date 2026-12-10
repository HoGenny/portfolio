export type ProjectCategoryKey = "full-stack" | "frontend" | "research" | "ai" | "cloud" | "java" | "cs";

export type ProjectMeta = {
  slug: string;
  title: string;
  summary: string;
  categoryKey: ProjectCategoryKey;
  stackLine?: string;
  teamSize?: number;
  period?: string;
  tags: string[];
  /** public 기준 경로. 예: /projects/dalm.webp (가로:세로 약 2.3:1) */
  thumbnail?: string;
  links: { github?: string; demo?: string; appStore?: string };
  highlights: string[];
  /** 정렬 순서 (작을수록 앞) */
  order?: number;
  /** 예: "진행 중" */
  status?: string;
  /** 예: "AI 파트 담당", "개인 프로젝트" */
  role?: string;
  /** true면 프로젝트 섹션 위쪽에 배너가 있는 큰 카드로 보여 준다 */
  featured?: boolean;
  /** true면 목록 끝의 '더보기'를 눌러야 보인다 */
  more?: boolean;
  /** true면 목록에서 숨김 (파일은 보관) */
  hidden?: boolean;
};
